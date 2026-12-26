import {reply} from './contact-core.mjs';
export const BASIC_OPTIONS=Object.freeze({advancedOptions:{checkLevel:'basic'}});
export function protectContact(handler, check) {
  return async request => {
    if(request.method!=='POST') return handler(request);
    try {
      const verdict=await check(BASIC_OPTIONS);
      if(verdict?.isBot!==false) return reply(403,{ok:false,code:'verification_failed',error:'We could not verify your browser. Your draft is still here. Please try again or email me instead.'});
    } catch {
      return reply(503,{ok:false,code:'verification_unavailable',error:'Browser verification is temporarily unavailable. Your draft is still here. Please try again or email me instead.'});
    }
    return handler(request);
  };
}
