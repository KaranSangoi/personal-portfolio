import smtp from '../contact/smtp-contact.mjs';
import {previewContact} from '../contact/preview-contact.mjs';
import {protectContact} from '../contact/bot-protected-contact.mjs';
import {checkBotId} from '../contact/runtime/bot-check.mjs';
export const config={maxDuration:15};
const handle=process.env.VERCEL_ENV==='preview'?previewContact(process.env.VERCEL_URL):smtp.fetch;
export default {fetch:protectContact(handle,checkBotId)};
