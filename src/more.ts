import { BadRequestException, Body, Controller, Get, Param, ParseUUIDPipe, Post, Req } from '@nestjs/common';
import { Roles, User } from './auth';
import { db } from './db';
import { providers } from './providers';

const own = `($1 in (a.patient_id,a.doctor_id,c.owner_id) or $2='admin')`;
const join = `join appointments a on a.id=o.appointment_id left join clinics c on c.id=a.clinic_id`;
const flow = ['placed', 'accepted', 'dispatched', 'done'];

@Controller()
export class MoreController {
  @Roles('patient') @Post('abha')
  async abha(@Body() b: { abha: string }, @Req() req: { user: User }) {
    const id = String(b.abha ?? '').replace(/[-\s]/g, '');
    if (!/^\d{14}$/.test(id)) throw new BadRequestException('ABHA number has 14 digits');
    if (!(await providers.abdm.verify(id))) throw new BadRequestException('ABHA not verified');
    await db.query('update users set abha_id=$2 where id=$1', [req.user.sub, id]);
    return { ok: true };
  }

  @Roles('admin') @Post('admin/partners')
  async partner(@Body() b: any) {
    if (!['pharmacy', 'lab'].includes(b.kind) || !b.name || !b.phone || !/^\d{6}$/.test(b.pincode)) throw new BadRequestException('Fill all partner details');
    await db.query('insert into partners(kind,name,phone,pincode) values($1,$2,$3,$4)', [b.kind, b.name, b.phone, b.pincode]);
    return { ok: true };
  }

  // Routes to the same PIN code, else the same 3-digit sorting district.
  @Roles('patient', 'mitra') @Post('orders')
  async order(@Body() b: any, @Req() req: { user: User }) {
    if (!/^\d{6}$/.test(b.pincode) || !b.items) throw new BadRequestException('Enter PIN code and items');
    const a = (await db.query(`select a.id from appointments a left join clinics c on c.id=a.clinic_id
      join prescriptions r on r.appointment_id=a.id where a.id=$3 and ${own}`, [req.user.sub, req.user.role, b.appointmentId])).rows[0];
    if (!a) throw new BadRequestException('No prescription for this consultation');
    const p = (await db.query(`select * from partners where kind=$1 and left(pincode,3)=left($2,3)
      order by (pincode=$2) desc limit 1`, [b.kind, b.pincode])).rows[0];
    if (!p) throw new BadRequestException('No partner near this PIN code yet');
    await db.query(`insert into orders(appointment_id,partner_id,items) values($1,$2,$3) on conflict do nothing`, [a.id, p.id, String(b.items).slice(0, 2000)]);
    return { partner: p.name };
  }

  @Get('orders')
  async orders(@Req() req: { user: User }) {
    return (await db.query(`select o.id,o.status,o.items,p.name partner,p.kind from orders o join partners p on p.id=o.partner_id ${join}
      where ${own} order by o.created_at desc limit 50`, [req.user.sub, req.user.role])).rows;
  }

  @Roles('admin') @Post('admin/orders/:id/next')
  async next(@Param('id', ParseUUIDPipe) id: string) {
    await db.query(`update orders set status=($2::text[])[least(array_position($2::text[],status)+1,4)] where id=$1`, [id, flow]);
    return { ok: true };
  }
}
