import {createHash, timingSafeEqual} from 'node:crypto';
import {createContact, reply, safeEmail, TOPICS} from './contact-core.mjs';
import {smtpConfig, verifiedSMTP} from './smtp-config.mjs';
import {makeTransport, waitUntil, getDeadline} from './runtime/transport.mjs';

const unavailable=()=>reply(503,{ok:false,error:'Sending is temporarily unavailable. You can still use the email draft.'});
const matches=(a,b)=>typeof a==='string' && typeof b==='string' && b.length>=32 && a.length===b.length &&
  timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());
const digest=value=>createHash('sha256').update(value).digest('base64url');
const minute=60_000, retryWindow=10*minute;

// Per-instance secondary controls. A distributed edge rate limit is also required before enabling public delivery.
export function smtpHandler(env, {make=makeTransport,now=Date.now,defer=waitUntil,deadline=getDeadline,log=console.info,preview=false}={}) {
  const config=smtpConfig(env), enabled=verifiedSMTP(env);
  const cc=safeEmail(env.CONTACT_CC)&&config&&env.CONTACT_CC.toLowerCase()!==config.recipient.toLowerCase()?env.CONTACT_CC:null;
  const copyLog=status=>{try{log('portfolio_contact_cc '+status);}catch{}};
  const recent=new Map(), budget=new Map();
  return async request => {
    if(request.method!=='POST') return reply(405,{ok:false,error:'Use the enquiry form to send a message.'},{allow:'POST'});
    if(!config || (!enabled && !matches(request.headers.get('x-contact-smoke'),env.CONTACT_SMOKE_TOKEN))) return unavailable();
    const {host,port,user,pass,recipient,origin}=config;
    return createContact({expectedOrigin:origin,preview,submit:async ({id,name,email,topic,message})=>{
      const timestamp=now();
      for(const [key,row] of recent) if(row.exp<=timestamp) recent.delete(key);
      for(const [key,row] of budget) if(row.exp<=timestamp) budget.delete(key);
      const fingerprint=digest(JSON.stringify({name,email,topic,message}));
      const prior=recent.get(id);
      if(prior) return prior.fingerprint===fingerprint?prior.promise:'conflict';
      if(recent.size>=500 || budget.size>=500) return 'limited';
      const keys=['all','reply:'+digest(email.toLowerCase())];
      if(keys.some((key,i)=>(budget.get(key)?.count??0)>=[12,3][i])) return 'limited';
      for(const key of keys){
        const entry=budget.get(key)??{count:0,exp:timestamp+minute}; entry.count++; budget.set(key,entry);
      }
      const deliver=async (destination,copy=false)=>{
        const transport=make({host,port,secure:port===465,requireTLS:port===587,auth:{user,pass},
          tls:{servername:host,minVersion:'TLSv1.2',rejectUnauthorized:true},
          dnsTimeout:copy?1800:3000,connectionTimeout:copy?2200:3500,greetingTimeout:copy?2200:3500,socketTimeout:copy?4000:6500,
          disableFileAccess:true,disableUrlAccess:true, logger:false,debug:false});
        try{
          const receipt=await transport.sendMail({
            from:{name:'Portfolio enquiries',address:user},to:{address:recipient,name:''},
            replyTo:{address:email,name:''},
            ...(copy?{cc:{address:destination,name:''}}:{}),
            envelope:{from:user,to:[destination]},
            messageId:'<portfolio-'+id+'@'+user.split('@')[1]+'>',
            subject:'Portfolio enquiry: '+TOPICS[topic],
            text:'Name: '+name+'\nEmail: '+email+'\nService: '+TOPICS[topic]+'\nReference: '+id+'\n\n'+message,
          });
          return receipt?.accepted?.some(value=>String(value).toLowerCase()===destination.toLowerCase())??false;
        }catch{return false;}
        finally{try{transport.close();}catch{}}
      };
      const promise=(async()=>{
        if(!await deliver(recipient)) return 'unavailable';
        if(cc&&enabled) {
          try {
            if(deadline()?.getTime()-now()<2500) copyLog('deadline');
            else {
              let scheduled=false;
              defer(Promise.resolve().then(async ()=>{
                if(!scheduled) return;
                try {copyLog(await deliver(cc,true)?'accepted':'unavailable');}
                catch {copyLog('unavailable');}
              }));
              scheduled=true;
            }
          } catch {copyLog('unavailable');}
        }
        return 'accepted';
      })();
      recent.set(id,{fingerprint,exp:timestamp+retryWindow,promise});
      const result=await promise;
      if(result!=='accepted') recent.delete(id);
      return result;
    }})(request);
  };
}
export default {fetch:smtpHandler(process.env)};
