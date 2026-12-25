import { BadRequestException, Body, Controller, Get, HttpException, Param, ParseUUIDPipe, Post, Req, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { createHmac } from 'crypto';
import * as jwt from 'jsonwebtoken';
import { Public, Roles, User } from './auth';
import { cfg } from './config';
import { db, tx } from './db';
import { checkPass, hashPass } from './password';
import { providers } from './providers';

const bad = (m: string): never => { throw new BadRequestException(m); };
const text = (v: unknown, m: string) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 2000) : bad(m));
const phone = (v: unknown) => (typeof v === 'string' && /^[6-9]\d{9}$/.test(v) ? v : bad('Enter a 10-digit mobile number'));
const strong = (v: unknown) => (typeof v === 'string' && v.length >= 8 ? v : bad('Password needs 8+ characters'));
const sign = (u: { id: string; role: string; name: string }) => ({ role: u.role, name: u.name,
  token: jwt.sign({ sub: u.id, role: u.role }, cfg.need('JWT_SECRET'), { expiresIn: '8h' }) });

async function useCode(p: string, code: string) {
  const o = (await db.query(`update otps set attempts=attempts+1 where phone=$1 and attempts<5
    and sent_at > now() - interval '5 minutes' returning hash`, [p])).rows[0];
  if (!o || o.hash !== createHmac('sha256', cfg.need('JWT_SECRET')).update(p + code).digest('hex')) bad('Wrong or expired code');
  await db.query('delete from otps where phone=$1', [p]);
}
const fails = new Map<string, { n: number; until: number }>();

@Controller()
export class AccountController {
  @Public() @Get('config')
  config() { return { dev: cfg.dev, keyId: cfg.dev ? '' : cfg.need('RAZORPAY_KEY_ID') }; }

  @Public() @Post('auth/register')
  async register(@Body() b: any) {
    const p = phone(b.phone), pass = strong(b.password), name = text(b.name, 'Enter your name');
    if (!['patient', 'mitra', 'doctor'].includes(b.role)) bad('Invalid role');
    const reg = b.role === 'patient' ? '' : text(b.regNo, 'Enter your registration number');
    await useCode(p, b.code);
    if ((await db.query('select 1 from users where phone=$1 and pass_hash is not null', [p])).rowCount) bad('Already registered');
    return tx(async q => {
      const u = (await q.query('insert into users(role,phone,name,pass_hash) values($1,$2,$3,$4) returning id,role,name',
        [b.role, p, name, hashPass(pass)])).rows[0];
      if (b.role === 'doctor') await q.query('insert into doctors(user_id,fee_paise,reg_no) values($1,30000,$2)', [u.id, reg]);
      if (b.role === 'mitra') await q.query('insert into clinics(owner_id,name,reg_no) values($1,$2,$3)', [u.id, name, reg]);
      return sign(u);
    });
  }

  @Public() @Post('auth/login')
  async login(@Body() b: any) {
    const p = phone(b.phone), f = fails.get(p);
    if (f && f.n >= 5 && f.until > Date.now()) throw new HttpException('Too many tries. Wait 15 minutes.', 429);
    const u = (await db.query('select * from users where phone=$1 and pass_hash is not null', [p])).rows[0];
    if (!u || !checkPass(String(b.password ?? ''), u.pass_hash)) {
      fails.set(p, { n: f && f.until > Date.now() ? f.n + 1 : 1, until: Date.now() + 900000 });
      throw new UnauthorizedException('Wrong number or password');
    }
    fails.delete(p);
    return sign(u);
  }

  // Forgot password: POST /auth/otp, then this.
  @Public() @Post('auth/reset')
  async reset(@Body() b: any) {
    const p = phone(b.phone), pass = strong(b.password);
    await useCode(p, b.code);
    await db.query('update users set pass_hash=$2 where phone=$1 and pass_hash is not null', [p, hashPass(pass)]);
    fails.delete(p);
    return { ok: true };
  }

  @Get('doctors')
  async doctors() {
    return (await db.query(`select u.id,u.name,d.fee_paise from doctors d join users u on u.id=d.user_id where d.kyc_status='verified'`)).rows;
  }

  @Roles('mitra') @Post('patients')
  async patient(@Body() b: any) {
    const old = (await db.query(`select id from users where role='patient' and phone=$1 and name=$2 limit 1`, [b.phone, b.name])).rows[0];
    if (old) return old;
    return (await db.query(`insert into users(role,phone,name) values('patient',$1,$2) returning id`,
      [phone(b.phone), text(b.name, 'Enter patient name')])).rows[0];
  }

  @Get('appointments')
  async list(@Req() req: { user: User }) {
    return (await db.query(`select a.id,a.status,a.complaint,a.vitals,a.created_at,pu.name patient,du.name doctor,
      p.order_id,p.amount_paise,r.diagnosis,r.medicines,r.advice,
      (select sum(amount_paise) from ledger_entries l where l.payment_id=p.id and l.status='released'
        and l.party=case when $2='doctor' then 'doctor' when $2='mitra' then 'clinic' end) earned
      from appointments a join users pu on pu.id=a.patient_id join users du on du.id=a.doctor_id
      join payments p on p.appointment_id=a.id left join clinics c on c.id=a.clinic_id
      left join prescriptions r on r.appointment_id=a.id
      where $2='admin' or $1 in (a.patient_id,a.doctor_id,c.owner_id) order by a.created_at desc limit 100`,
      [req.user.sub, req.user.role])).rows;
  }

  @Roles('doctor') @Post('consultations/:id/prescription')
  async prescribe(@Param('id', ParseUUIDPipe) id: string, @Body() b: any, @Req() req: { user: User }) {
    const r = await db.query(`insert into prescriptions(appointment_id,diagnosis,medicines,advice)
      select id,$3,$4,$5 from appointments where id=$1 and doctor_id=$2 and status='live'`,
      [id, req.user.sub, text(b.diagnosis, 'Enter diagnosis'), text(b.medicines, 'Enter medicines'), String(b.advice ?? '')])
      .catch(e => { if (e.code === '23505') return { rowCount: 1 }; throw e; });
    if (!r.rowCount) throw new ForbiddenException('Join the call first');
    const p = (await db.query('select u.phone,u.name from appointments a join users u on u.id=a.patient_id where a.id=$1 and a.doctor_id=$2', [id, req.user.sub])).rows[0];
    if (p) providers.wa.send(p.phone, p.name).catch(e => console.error(e.message));
    return { ok: true };
  }

  @Roles('admin') @Get('admin/pending')
  async pending() {
    return (await db.query(`select u.id,u.name,u.phone,u.role,coalesce(d.reg_no,c.reg_no) reg_no from users u
      left join doctors d on d.user_id=u.id left join clinics c on c.owner_id=u.id
      where d.kyc_status='pending' or c.kyc_status='pending'`)).rows;
  }

  @Roles('admin') @Post('admin/approve/:id')
  async approve(@Param('id', ParseUUIDPipe) id: string, @Body() b: any) {
    const account = text(b.account, 'Enter the Razorpay linked account id');
    const u = (await db.query('select name,phone,role from users where id=$1', [id])).rows[0] ?? bad('No such user');
    const k = await providers.kyc.verify({ name: u.name, phone: u.phone, role: u.role });
    if (k.status !== 'verified') bad(`KYC ${k.status}`);
    const t = u.role === 'doctor' ? ['doctors', 'user_id'] : ['clinics', 'owner_id'];
    await db.query(`update ${t[0]} set kyc_status='verified', razorpay_account=$2 where ${t[1]}=$1`, [id, account]);
    return { ok: true };
  }
}
