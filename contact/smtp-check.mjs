import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {smtpHandler} from './smtp-contact.mjs';

const origin='https://portfolio.test', recipient='contact@example.com', user='sender@example.com';
const token='synthetic-token-used-only-by-this-test-000';
const env={CONTACT_ALLOWED_ORIGIN:origin,CONTACT_SMTP_HOST:'mail.example.com',CONTACT_SMTP_USER:user,
  CONTACT_SMTP_PASSWORD:'synthetic-not-a-password',CONTACT_SMTP_PORT:'465',CONTACT_TO:recipient,CONTACT_SMOKE_TOKEN:token};
const fixture={name:'Site smoke test',email:'test@example.com',topic:'ads',message:'Synthetic landing-page enquiry only.',website:''};
const sends=[];const options=[];let fail=false;
const dependencies={ make(config){
  options.push(config);
  return {async sendMail(mail){sends.push(mail);if(fail) return {accepted:[],rejected:[recipient]};return {accepted:[recipient]};},close(){}};
}};
const fixtureReq=({pathOrigin=origin,headerOrigin=origin,method='POST',headers={},body=fixture,id=randomUUID()}={})=>
  new Request(pathOrigin+'/api/contact',{method,headers:{origin:headerOrigin,'sec-fetch-site':'same-origin','content-type':'application/json','idempotency-key':id,...headers},
    ...(method==='POST'?{body:JSON.stringify(body)}:{})});

const disabled=smtpHandler(env,dependencies);
assert.equal((await disabled(fixtureReq())).status,503);
assert.equal((await disabled(fixtureReq({headers:{'x-contact-smoke':token+'-wrong'}}))).status,503);
assert.equal(sends.length,0);
const smoke=await disabled(fixtureReq({headers:{'x-contact-smoke':token}}));
assert.equal(smoke.status,201); assert.equal((await smoke.json()).delivery,'email');
assert.equal(options[0].tls.rejectUnauthorized,true);
assert.equal(options[0].tls.minVersion,'TLSv1.2');
assert.equal(options[0].secure,true);
assert.equal(options[0].auth.user,user);
assert.deepEqual(sends[0].envelope,{from:user,to:[recipient]});
assert.equal(sends[0].replyTo.address,fixture.email);
assert.equal(sends[0].from.address,user);
assert.match(sends[0].text,/Synthetic landing-page enquiry only/);

const verified=smtpHandler({...env,CONTACT_DELIVERY_VERIFIED:'1',CONTACT_SMTP_PORT:'587'},dependencies);
assert.equal((await verified(fixtureReq({method:'GET'}))).status,405);
assert.equal((await verified(fixtureReq({headerOrigin:'https://example.com'}))).status,403);
assert.equal((await verified(fixtureReq({headers:{'sec-fetch-site':'cross-site'}}))).status,403);
assert.equal((await verified(fixtureReq({headers:{'content-type':'text/plain'}}))).status,415);
assert.equal((await verified(fixtureReq({body:{...fixture,website:'filled'}}))).status,400);
assert.equal((await verified(fixtureReq({body:{...fixture,email:'bad address'}}))).status,400);
assert.equal((await verified(fixtureReq({body:{...fixture,message:'x'.repeat(17000)}}))).status,413);
assert.equal(sends.length,1);

const id=randomUUID();
const results=await Promise.all([verified(fixtureReq({id})),verified(fixtureReq({id}))]);
assert.deepEqual(results.map(x=>x.status),[201,201]);assert.equal(sends.length,2);
assert.equal(options[1].secure,false);assert.equal(options[1].requireTLS,true);
assert.equal((await verified(fixtureReq({id,body:{...fixture,message:'A different synthetic message.'}}))).status,409);
fail=true;
assert.equal((await verified(fixtureReq())).status,503);
fail=false;
assert.equal((await verified(fixtureReq())).status,201);
assert.equal((await verified(fixtureReq())).status,429);
const noTLS=smtpHandler({...env,CONTACT_DELIVERY_VERIFIED:'1',CONTACT_SMTP_PORT:'25'},dependencies);
assert.equal((await noTLS(fixtureReq())).status,503);
assert.equal(sends.length,4);
console.log('SMTP handler smoke passed: 465 + 587 (TLS enforced), fixed envelope, Reply-To, stage gate, duplicate suppression, validation, sender rejection and rate limit. Transport is a substitute, not real delivery evidence.');

const cc='owner@example.org';
function check({address=cc,copyFails=false,localFails=false,late=false,stall=false}={}){
  const mails=[],logs=[],jobs=[];let resume;
  const handle=smtpHandler({...env,CONTACT_DELIVERY_VERIFIED:'1',CONTACT_CC:address},{
    deadline:()=>late?new Date(Date.now()+100):undefined,
    defer:x=>jobs.push(x),log:x=>logs.push(x),
    make:()=>({sendMail:async m=>{
      mails.push(m); const to=m.envelope.to[0];
      if(to===recipient) return {accepted:localFails?[]:[recipient]};
      if(stall) return new Promise(resolve=>{resume=()=>resolve({accepted:[cc]});});
      if(copyFails) throw new Error('Provider error with sensitive data');
      return {accepted:[cc]};
    },close(){}})
  });
  return {handle,mails,logs,jobs,resume:()=>resume()};
}
const test=check({stall:true}),dupeId=randomUUID();
const duplicate=await Promise.all([
  test.handle(fixtureReq({id:dupeId,body:{...fixture,cc:'ignored@example.net'}})),
  test.handle(fixtureReq({id:dupeId}))
]);
assert.deepEqual(duplicate.map(r=>r.status),[201,201]);
assert.deepEqual(await duplicate[0].json(),{ok:true,id:dupeId,delivery:'email'});
assert.equal(test.jobs.length,1);test.resume();await Promise.all(test.jobs);
assert.deepEqual(test.mails.map(m=>m.envelope.to),[[recipient],[cc]]);
assert.equal(test.mails[0].cc,undefined);
assert.equal(test.mails[1].cc.address,cc);
assert.equal(test.mails[1].to.address,recipient);
for(const prop of ['messageId','text','subject','replyTo','from'])assert.deepEqual(test.mails[0][prop],test.mails[1][prop]);
assert.deepEqual(test.logs,['portfolio_contact_cc accepted']);

const failed=check({copyFails:true});
assert.equal((await failed.handle(fixtureReq())).status,201);
await Promise.all(failed.jobs);
assert.deepEqual(failed.logs,['portfolio_contact_cc unavailable']);
assert.equal(failed.mails.length,2);
const local=check({localFails:true});
assert.equal((await local.handle(fixtureReq())).status,503);
assert.equal(local.mails.length,1);assert.equal(local.jobs.length,0);
for(const address of ['',recipient,'invalid']){
  const disabled=check({address});
  assert.equal((await disabled.handle(fixtureReq())).status,201);
  assert.equal(disabled.mails.length,1);assert.equal(disabled.jobs.length,0);assert.equal(disabled.logs.length,0);
}
const late=check({late:true});
assert.equal((await late.handle(fixtureReq())).status,201);
assert.equal(late.mails.length,1);assert.deepEqual(late.logs,['portfolio_contact_cc deadline']);
console.log('CC mock: asynchronous success, fixed envelope/Reply-To, duplicate suppression, Gmail rejection without local failure, primary rejection, no CC, deadline, and sanitized logs all passed.');
