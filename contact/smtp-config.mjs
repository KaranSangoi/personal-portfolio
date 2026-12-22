import {safeEmail} from './contact-core.mjs';

export function smtpConfig(env) {
  const {CONTACT_SMTP_HOST:host, CONTACT_SMTP_PORT:portString, CONTACT_SMTP_USER:user,
    CONTACT_SMTP_PASSWORD:pass, CONTACT_TO:recipient, CONTACT_ALLOWED_ORIGIN:origin} = env;
  const port=Number(portString);
  if(typeof host!=='string' || host.length>253 || !/^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(host)
    || ![465,587].includes(port) || !safeEmail(user) || !safeEmail(recipient) || pass?.trim()==='' || typeof pass!=='string') return null;
  try { const url=new URL(origin); if(url.protocol!=='https:' || url.origin!==origin) return null; } catch {return null;}
  return {host,port,user,pass,recipient,origin};
}
export const verifiedSMTP = env => env.CONTACT_DELIVERY_VERIFIED==='1' && smtpConfig(env)!==null;
