import { randomInt, randomUUID } from 'crypto';
import { cfg } from './config';

export type Share = { account: string; paise: number };
export interface Providers {
  wa: { send(phone: string, patient: string): Promise<void> };
  abdm: { verify(abha: string): Promise<boolean> };
  sms: { newCode(): string; send(phone: string, code: string): Promise<void> };
  pay: {
    order(paise: number, receipt: string, shares: Share[]): Promise<{ id: string; transferIds: string[] }>;
    release(transferId: string): Promise<void>;
  };
  kyc: { verify(data: Record<string, string>): Promise<{ status: 'verified' | 'pending' | 'rejected' }> };
}

const mock: Providers = {
  wa: { send: async p => console.log(`[mock whatsapp] ${p}`) },
  abdm: { verify: async () => true },
  sms: { newCode: () => '123456', send: async (p, c) => console.log(`[mock sms] ${p}: ${c}`) },
  pay: {
    order: async (_a, _r, s) => ({ id: `order_mock_${randomUUID()}`, transferIds: s.map(() => `trf_mock_${randomUUID()}`) }),
    release: async (id) => console.log(`[mock release] ${id}`),
  },
  kyc: { verify: async () => ({ status: 'verified' }) },
};

async function call(url: string, method: string, headers: Record<string, string>, body: unknown): Promise<any> {
  const r = await fetch(url, { method, headers: { 'content-type': 'application/json', ...headers },
    body: JSON.stringify(body), signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`Provider error ${r.status} from ${new URL(url).host}`);
  return r.json();
}
const rzp = () => ({ authorization: 'Basic ' + Buffer.from(
  `${cfg.need('RAZORPAY_KEY_ID')}:${cfg.need('RAZORPAY_KEY_SECRET')}`).toString('base64') });

// PROD: check each request shape against the provider's current docs before go-live.
const live: Providers = {
  wa: { send: async (phone, patient) => { await call(`https://graph.facebook.com/${cfg.need('WHATSAPP_API_VERSION')}/${cfg.need('WHATSAPP_PHONE_ID')}/messages`, 'POST',
    { authorization: `Bearer ${cfg.need('WHATSAPP_TOKEN')}` }, { messaging_product: 'whatsapp', to: `91${phone}`, type: 'template',
    template: { name: cfg.need('WHATSAPP_TEMPLATE'), language: { code: 'en' }, components: [{ type: 'body', parameters: [{ type: 'text', text: patient }] }] } }); } },
  // PLACEHOLDER: real ABDM needs sandbox onboarding, session tokens and consent flows.
  abdm: { verify: async abha => (await call(cfg.need('ABDM_ADAPTER_URL'), 'POST', {}, { abha })).verified === true },
  sms: {
    newCode: () => String(randomInt(100000, 1000000)),
    send: async (phone, code) => {
      const r = await call('https://www.fast2sms.com/dev/bulkV2', 'POST', { authorization: cfg.need('FAST2SMS_API_KEY') },
        { route: 'otp', variables_values: code, numbers: phone });
      if (!r.return) throw new Error('SMS rejected');
    },
  },
  pay: {
    order: async (amount, receipt, shares) => {
      const o = await call('https://api.razorpay.com/v1/orders', 'POST', rzp(), { amount, currency: 'INR', receipt,
        transfers: shares.map(s => ({ account: s.account, amount: s.paise, currency: 'INR', on_hold: true })) });
      // match transfers by account, not by position
      return { id: o.id, transferIds: shares.map(s => o.transfers.find((t: any) => t.recipient === s.account).id) };
    },
    release: async (id) => { await call(`https://api.razorpay.com/v1/transfers/${id}`, 'PATCH', rzp(), { on_hold: false }); },
  },
  // TODO: replace path and response mapping with the RPACPC API spec
  kyc: { verify: (data) => call(cfg.need('KYC_API_URL'), 'POST', { authorization: `Bearer ${cfg.need('KYC_API_KEY')}` }, data) },
};

export const providers: Providers = cfg.dev ? mock : live;
