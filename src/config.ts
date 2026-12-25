const need = (k: string) => { const v = process.env[k]; if (!v) throw new Error(`Missing env ${k}`); return v; };
const mode = need('APP_MODE');
if (mode !== 'dev' && mode !== 'prod') throw new Error('APP_MODE must be dev or prod');
if (mode === 'prod') {
  ['FAST2SMS_API_KEY','RAZORPAY_KEY_ID','RAZORPAY_KEY_SECRET','KYC_API_URL','KYC_API_KEY'].forEach(need);
  for (const k of ['JWT_SECRET','LIVEKIT_API_SECRET','RAZORPAY_WEBHOOK_SECRET'])
    if (['change-me','secret','mock-webhook-secret'].includes(need(k))) throw new Error(`${k} still has its dev value`);
}
export const cfg = { dev: mode === 'dev', need };
