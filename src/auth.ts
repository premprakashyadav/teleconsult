import { BadRequestException, Body, CanActivate, Controller, ExecutionContext, HttpException, Post,
  SetMetadata, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createHmac } from 'crypto';
import * as jwt from 'jsonwebtoken';
import { cfg } from './config';
import { db } from './db';
import { providers } from './providers';

export const Public = () => SetMetadata('public', true);
export const Roles = (...r: string[]) => SetMetadata('roles', r);
export type User = { sub: string; role: string };

export class AuthGuard implements CanActivate {
  private reflect = new Reflector();
  canActivate(ctx: ExecutionContext) {
    const at = [ctx.getHandler(), ctx.getClass()];
    if (this.reflect.getAllAndOverride('public', at)) return true;
    const req = ctx.switchToHttp().getRequest();
    try {
      req.user = jwt.verify((req.headers.authorization ?? '').replace('Bearer ', ''),
        cfg.need('JWT_SECRET'), { algorithms: ['HS256'] });
    } catch { throw new UnauthorizedException(); }
    const roles = this.reflect.getAllAndOverride<string[]>('roles', at);
    return !roles || roles.includes(req.user.role);
  }
}

const hash = (v: string) => createHmac('sha256', cfg.need('JWT_SECRET')).update(v).digest('hex');
const phoneOf = (p: unknown) => {
  if (typeof p !== 'string' || !/^[6-9]\d{9}$/.test(p)) throw new BadRequestException('Invalid phone');
  return p;
};

@Controller('auth')
export class AuthController {
  @Public() @Post('otp')
  async otp(@Body() b: { phone: string }) {
    const phone = phoneOf(b.phone), code = providers.sms.newCode();
    const r = await db.query(
      `insert into otps(phone,hash) values($1,$2) on conflict(phone) do update
       set hash=$2, attempts=0, sent_at=now() where otps.sent_at < now() - interval '60 seconds'`,
      [phone, hash(phone + code)]);
    if (!r.rowCount) throw new HttpException('Wait before asking again', 429);
    await providers.sms.send(phone, code);
    return { sent: true };
  }

  @Public() @Post('verify')
  async verify(@Body() b: { phone: string; code: string; role: string }) {
    const phone = phoneOf(b.phone);
    const o = (await db.query(
      `update otps set attempts=attempts+1 where phone=$1 and attempts<5
       and sent_at > now() - interval '5 minutes' returning hash`, [phone])).rows[0];
    if (!o || o.hash !== hash(phone + b.code)) throw new UnauthorizedException('Wrong or expired code');
    const u = (await db.query(`select id, role from users where phone=$1 and role=$2 order by created_at limit 1`,
      [phone, b.role])).rows[0];
    if (!u) throw new UnauthorizedException('No account for this role');
    await db.query('delete from otps where phone=$1', [phone]);
    return { token: jwt.sign({ sub: u.id, role: u.role }, cfg.need('JWT_SECRET'), { expiresIn: '8h' }) };
  }
}
