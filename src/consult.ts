import { BadRequestException, Body, Controller, ForbiddenException, Param, ParseUUIDPipe, Post, Req } from '@nestjs/common';
import { AccessToken } from 'livekit-server-sdk';
import { createHmac, randomUUID } from 'crypto';
import { Roles, User } from './auth';
import { cfg } from './config';
import { db, tx } from './db';
import { providers } from './providers';

const mine = async (id: string, u: User) => {
  const a = (await db.query(
    `select a.* from appointments a left join clinics c on c.id=a.clinic_id
     where a.id=$1 and $2 in (a.patient_id, a.doctor_id, c.owner_id)`, [id, u.sub])).rows[0];
  if (!a) throw new ForbiddenException();
  return a;
};

@Controller()
export class ConsultController {
  @Roles('patient', 'mitra') @Post('appointments')
  async book(@Body() b: { patientId?: string; doctorId: string; complaint?: string; vitals?: object; consent?: boolean; clientId?: string }, @Req() req: { user: User }) {
    const u = req.user;
    if (b.clientId) {
      const old = (await db.query(`select a.id from appointments a left join clinics c on c.id=a.clinic_id where a.client_id=$1 and $2 in (a.patient_id,c.owner_id)`, [b.clientId, u.sub])).rows[0];
      if (old) return { appointmentId: old.id };
    }
    if (!b.consent || !b.complaint) throw new BadRequestException('Complaint and consent are required');
    const patientId = u.role === 'patient' ? u.sub : b.patientId;
    const p = (await db.query(`select 1 from users where id=$1 and role='patient'`, [patientId])).rows[0];
    const d = (await db.query(`select * from doctors where user_id=$1 and kyc_status='verified'`, [b.doctorId])).rows[0];
    const c = u.role === 'mitra'
      ? (await db.query(`select * from clinics where owner_id=$1 and kyc_status='verified'`, [u.sub])).rows[0] : null;
    if (!p || !d || (u.role === 'mitra' && !c)) throw new BadRequestException('Patient, doctor or clinic not eligible');
    const total: number = d.fee_paise;
    const doctor = Math.floor(total * Number(cfg.need('DOCTOR_PCT')) / 100);
    const platform = Math.floor(total * Number(cfg.need('PLATFORM_PCT')) / 100);
    const clinic = c ? total - doctor - platform : 0;
    const shares = [{ party: 'doctor', account: d.razorpay_account, paise: doctor },
      ...(c ? [{ party: 'clinic', account: c.razorpay_account, paise: clinic }] : [])];
    const id = randomUUID();
    const order = await providers.pay.order(total, id, shares);
    await tx(async q => {
      await q.query('insert into appointments(id,patient_id,doctor_id,clinic_id,complaint,vitals,consent_at,client_id) values($1,$2,$3,$4,$5,$6,now(),$7)',
        [id, patientId, b.doctorId, c?.id ?? null, b.complaint, b.vitals ?? {}, b.clientId ?? null]);
      const pay = (await q.query(`insert into payments(appointment_id,order_id,amount_paise,status)
        values($1,$2,$3,'created') returning id`, [id, order.id, total])).rows[0];
      const rows = [...shares.map((s, i) => [s.party, s.paise, order.transferIds[i]]),
        ['platform', total - doctor - clinic, null]];
      for (const r of rows) await q.query(
        'insert into ledger_entries(payment_id,party,amount_paise,transfer_id) values($1,$2,$3,$4)', [pay.id, ...r]);
    });
    return { appointmentId: id, orderId: order.id, amountPaise: total };
  }

  @Post('consultations/:id/token')
  async token(@Param('id', ParseUUIDPipe) id: string, @Req() req: { user: User }) {
    const a = await mine(id, req.user);
    if (!['paid', 'live'].includes(a.status)) throw new ForbiddenException('Not open for calls');
    const t = new AccessToken(cfg.need('LIVEKIT_API_KEY'), cfg.need('LIVEKIT_API_SECRET'),
      { identity: req.user.sub, ttl: '30m' });
    t.addGrant({ roomJoin: true, room: `consult-${id}`, canPublish: true, canSubscribe: true, canPublishData: true });
    await db.query(`update appointments set status='live' where id=$1`, [id]);
    return { url: cfg.need('LIVEKIT_URL'), token: await t.toJwt() };
  }

  // Safe to retry: only entries still held are released.
  @Roles('doctor') @Post('consultations/:id/complete')
  async complete(@Param('id', ParseUUIDPipe) id: string, @Req() req: { user: User }) {
    const a = await mine(id, req.user);
    if (!['live', 'completed'].includes(a.status)) throw new ForbiddenException('Call has not started');
    await db.query(`update appointments set status='completed' where id=$1`, [id]);
    const held = (await db.query(`select l.id, l.transfer_id from ledger_entries l join payments p on p.id=l.payment_id
      where p.appointment_id=$1 and p.status='captured' and l.status='held'`, [id])).rows;
    for (const l of held) {
      if (l.transfer_id) await providers.pay.release(l.transfer_id);
      await db.query(`update ledger_entries set status='released' where id=$1`, [l.id]);
    }
    return { released: held.length };
  }
}
