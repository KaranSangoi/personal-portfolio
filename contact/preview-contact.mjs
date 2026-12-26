import {smtpHandler} from './smtp-contact.mjs';
// Never load actual SMTP configuration on hosted preview. Same validation and rate limits, synthetic sink only.
export function previewContact(host, {onSink=()=>{}}={}) {
  let allowedOrigin='';
  try {
    const url=new URL('https://'+host);
    if (url.host===host && url.pathname==='/' && url.hostname.endsWith('.vercel.app')) allowedOrigin=url.origin;
  } catch {}
  const recipient='preview@example.com';
  return smtpHandler({CONTACT_ALLOWED_ORIGIN:allowedOrigin,CONTACT_SMTP_HOST:'mail.example.com',CONTACT_SMTP_PORT:'465',CONTACT_SMTP_USER:'sender@example.com',CONTACT_SMTP_PASSWORD:'synthetic-only',CONTACT_TO:recipient,CONTACT_DELIVERY_VERIFIED:'1'},{
    preview:true,
    make:()=>({async sendMail(mail){onSink(mail);return {accepted:[recipient]};},close(){}})
  });
}
