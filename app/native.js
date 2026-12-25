import { Capacitor } from '@capacitor/core';
import { BleClient, numberToUUID as id } from '@capacitor-community/bluetooth-le';
window.isNative = Capacitor.isNativePlatform();
// Standard Bluetooth health profiles only. Proprietary devices need the vendor SDK.
const P = {
  pulse: [0x180d, 0x2a37, v => ({ pulse: v.getUint8(0) & 1 ? v.getUint16(1, true) : v.getUint8(1) })],
  bp: [0x1810, 0x2a35, v => {
    const f = o => { const r = v.getUint16(o, true); let m = r & 0xfff, e = r >> 12; if (m > 2047) m -= 4096; if (e > 7) e -= 16; return m * 10 ** e; };
    const k = v.getUint8(0) & 1 ? 7.50062 : 1; // kPa to mmHg
    return { bp: `${Math.round(f(1) * k)}/${Math.round(f(3) * k)}` };
  }],
};
window.readDevice = async kind => {
  const [s, c, parse] = P[kind];
  await BleClient.initialize();
  const d = await BleClient.requestDevice({ services: [id(s)] });
  await BleClient.connect(d.deviceId);
  try {
    return await new Promise((ok, no) => {
      setTimeout(() => no(Error('No reading received')), 60000);
      BleClient.startNotifications(d.deviceId, id(s), id(c), v => ok(parse(v))).catch(no);
    });
  } finally { await BleClient.disconnect(d.deviceId); }
};
