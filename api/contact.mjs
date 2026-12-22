import {createContact, safeEmail, TOPICS} from '../contact/contact-core.mjs';

function configuredSender(from) {
  if (typeof from!=='string' || from.length>300 || /[\r\n]/.test(from)) return false;
  const bracket=from.match(/^[^<>]{1,80}<([^<>]+)>$/);
  return safeEmail(bracket?bracket[1].trim():from);
}
export default {
  async fetch(request) {
    const token=process.env.CONTACT_RESEND_API_KEY;
    const sender=process.env.CONTACT_FROM;
    const recipient=process.env.CONTACT_TO;
    let origin;
    try {
      const u=new URL(process.env.CONTACT_ALLOWED_ORIGIN);
      if(u.protocol==='https:' && u.origin===process.env.CONTACT_ALLOWED_ORIGIN) origin=u.origin;
    } catch {}
    const submit=(token?.trim() && configuredSender(sender) && safeEmail(recipient)) ? async ({id,name,email,topic,message})=>{
      const response=await fetch('https://api.resend.com/emails',{
        method:'POST',
        headers:{
          'authorization':'Bearer '+token,
          'content-type':'application/json',
          'idempotency-key':'portfolio-contact/'+id
        },
        body:JSON.stringify({
          from:sender,
          to:[recipient],
          reply_to:email,
          subject:'Portfolio enquiry: '+TOPICS[topic],
          text:'Name: '+name+'\nEmail: '+email+'\nService: '+TOPICS[topic]+'\nReference: '+id+'\n\n'+message
        }),
        cache:'no-store',
        redirect:'error',
        signal:AbortSignal.timeout(8000)
      });
      // Provider accepted the mail only after a successful response with a receipt ID. No PII logging or auto-reply.
      if(!response.ok) {await response.body?.cancel(); return response.status===409?'conflict':'unavailable';}
      const receipt=await response.json();
      return typeof receipt.id==='string' && receipt.id ? 'accepted' : 'unavailable';
    }:undefined;
    return createContact({expectedOrigin:origin,submit})(request);
  }
};
