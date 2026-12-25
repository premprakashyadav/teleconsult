import { BadRequestException, Body, Controller, Headers, HttpCode, Post, RawBodyRequest, Req } from '@nestjs/common';
import { createHmac, randomUUID, timingSafeEqual } from 'crypto';
import { Public } from './auth';
import { cfg } from './config';
import { tx } from './db';

async function capture(eventId: string, orderId: string, paymentId: string, amount: number) {
  await tx(async q => {
    const fresh = await q.query('insert into webhook_events(event_id) values($1) on conflict do nothing', [eventId]);
    if (!fresh.rowCount) return;
    const p = (await q.query(`update payments set status='captured', payment_id=$2
      where order_id=$1 and amount_paise=$3 and status='created' returning appointment_id`,
      [orderId, paymentId, amount])).rows[0];
    if (p) await q.query(`update appointments set status='paid' where id=$1 and status='booked'`, [p.appointment_id]);
  });
}

@Controller('webhooks')
export class WebhookController {
  @Public() @Post('razorpay') @HttpCode(200)
  async razorpay(@Req() req: RawBodyRequest<object>, @Headers('x-razorpay-signature') sig = '',
    @Headers('x-razorpay-event-id') eventId = '') {
    const want = createHmac('sha256', cfg.need('RAZORPAY_WEBHOOK_SECRET')).update(req.rawBody ?? '').digest('hex');
    if (sig.length !== want.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(want)) || !eventId)
      throw new BadRequestException('Bad signature');
    const body = JSON.parse(req.rawBody!.toString());
    if (body.event === 'payment.captured') {
      const p = body.payload.payment.entity;
      await capture(eventId, p.order_id, p.id, p.amount);
    }
    return { ok: true };
  }
}

// Registered in dev only: pretends the patient paid.
@Controller('dev')
export class DevController {
  @Public() @Post('pay')
  async pay(@Body() b: { orderId: string; amountPaise: number }) {
    await capture(randomUUID(), b.orderId, `pay_mock_${randomUUID()}`, b.amountPaise);
    return { ok: true };
  }
}
