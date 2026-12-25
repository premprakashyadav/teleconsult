import { db } from './db';
import { hashPass } from './password';
const [phone, pass] = process.argv.slice(2);
if (!/^[6-9]\d{9}$/.test(phone ?? '') || (pass ?? '').length < 10) throw new Error('Usage: create-admin <phone> <password, 10+ chars>');
db.query(`insert into users(role,phone,name,pass_hash) values('admin',$1,'Admin',$2)`, [phone, hashPass(pass)])
  .then(() => db.end());
