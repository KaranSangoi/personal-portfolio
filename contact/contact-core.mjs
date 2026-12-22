const LIMIT = 16_384;
const EMAIL = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i;
const UUID = /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i;
export const TOPICS = Object.freeze({
  ai:"AI integration",
  ads:"Google and Meta Ads",
  launch:"Launch or fix an app",
  web:"Website development",
  other:"Something else"
});
export const safeEmail = (value) => typeof value === 'string' && value.length <= 254 && EMAIL.test(value);
export const reply = (status, payload, extra = {}) => new Response(JSON.stringify(payload), {
  status,
  headers: {'content-type':'application/json; charset=utf-8', 'cache-control':'no-store',
    'x-content-type-options':'nosniff', ...extra}
});
const fail = (status, error, fields = undefined) => reply(status, {ok:false,error,...(fields ? {fields} : {})});
class BodyTooLarge extends Error {}
async function readJSON(request) {
  const advertised = request.headers.get('content-length');
  if (advertised && Number(advertised) > LIMIT) throw new BodyTooLarge();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('A request body is required');
  let count = 0, text = '';
  const decoder = new TextDecoder('utf-8',{fatal:true});
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) break;
      count += value.byteLength;
      if (count > LIMIT) { await reader.cancel(); throw new BodyTooLarge(); }
      text += decoder.decode(value,{stream:true});
    }
    return JSON.parse(text+decoder.decode());
  } finally { reader.releaseLock(); }
}
const string = (value) => typeof value === 'string' ? value.trim() : '';
export function createContact({expectedOrigin, submit, preview = false}) {
  return async (request) => {
    if (request.method !== 'POST') return reply(405,{ok:false,error:'Use the enquiry form to send a message.'},{allow:'POST'});
    if (!expectedOrigin || typeof submit !== 'function') return fail(503,'Sending is temporarily unavailable. Please try again later.');
    const origin=request.headers.get('origin'), fetchSite=request.headers.get('sec-fetch-site');
    if (origin !== expectedOrigin || (fetchSite && fetchSite !== 'same-origin')) {
      return fail(403,'Please open the contact page and try again.');
    }
    if ((request.headers.get('content-type')??'').split(';')[0].trim().toLowerCase() !== 'application/json') {
      return fail(415,'Please send your enquiry using the form.');
    }
    let body;
    try { body=await readJSON(request); }
    catch(e) { return e instanceof BodyTooLarge ? fail(413,'The message is too large.') : fail(400,'Please check the form and try again.'); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(400,'Please check the form and try again.');
    if (body.website !== undefined && (typeof body.website !== 'string' || body.website.trim())) {
      return fail(400,'The form could not be submitted. Refresh the page and try again.');
    }
    const name=string(body.name), email=string(body.email), topic=string(body.topic), message=string(body.message);
    const fields={};
    if (!name || name.length>100 || /[\u0000-\u001f\u007f]/u.test(name)) fields.name='Enter a name up to 100 characters.';
    if (!safeEmail(email)) fields.email='Enter a valid email address.';
    else if (preview && !/(?:@|\.)(?:example\.(?:com|org|net)|[a-z0-9-]+\.test)$/i.test(email)) fields.email='Use a sample email such as you@example.com in this private preview.';
    if (!Object.hasOwn(TOPICS,topic)) fields.topic='Choose the closest option.';
    if (message.length<10 || message.length>3000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(message)) {
      fields.message='Write a message between 10 and 3,000 characters.';
    }
    if (Object.keys(fields).length) return fail(400,'Please check the highlighted details.',fields);
    const supplied=request.headers.get('idempotency-key');
    if (supplied && !UUID.test(supplied)) return fail(400,'Please refresh the contact page and try again.');
    const id=supplied?.toLowerCase()??crypto.randomUUID();
    let result;
    try { result=await submit({id,name,email,topic,message}); }
    catch { return fail(503,'We could not save your enquiry. Please try again.'); }
    if (result==='limited') return reply(429,{ok:false,error:'Too many enquiries at the moment. Please try again in a minute.'},{'retry-after':'60'});
    if (result==='conflict') return fail(409,'The message changed during a retry. Please try sending it again.');
    if (result!=='accepted') return fail(503,'We could not confirm your enquiry. Please try again.');
    return reply(201,{ok:true,id,delivery:preview?'preview':'email'});
  };
}
