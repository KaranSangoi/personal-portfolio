# Portfolio enquiries on Vercel

The root api/contact.mjs is a standalone Vercel Node.js function. The current static build can stay static; its browser form submits JSON to the same-origin /api/contact route. No provider key belongs in site JavaScript, a NEXT_PUBLIC_ variable or a commit.

Before promoting the contact form on the public domain:

1. Verify hello@imkaransangoi.com as the intended receiving inbox. Choose a provider sender domain that Karan owns and is willing to authorize. In Resend use a verified sender on the domain and a domain-scoped sending-only API key. Check DNS ownership and provider terms first; do not change records with this patch.
2. Set the server-only Vercel environment variables for the intended environment, with separate test credentials/configuration where appropriate:
   - CONTACT_ALLOWED_ORIGIN: exact served origin with no trailing slash (e.g. https://imkaransangoi.com).
   - CONTACT_RESEND_API_KEY: verified sending-only credential.
   - CONTACT_FROM: provider-verified address, optionally in Display Name <address> form.
   - CONTACT_TO: fixed receiving inbox; never derived from visitor input.
3. Before exposing an anonymous live form, configure a platform rate-limit rule for POST /api/contact, and walk one synthetic public-flow submission through to the owner's actual inbox. Check provider logs for status without retaining/logging visitor contact content. Do not publish from a staging pass alone.
4. For receipt checks, the browser accepts delivery "email" only after a successful provider response with receipt ID; delivery, filtering and inbox placement must separately be checked using the owner's mailbox before launch. After go-live, verify consent/retention language and periodically confirm inbox placement. A visitor's email is used only as Reply-To: no auto-reply or arbitrary destination. If the provider or server configuration is unavailable the function reports failure rather than asserting success. Idempotent retries use a stable UUID for unchanged input.

Owner-only ChatGPT Site staging uses a distinct Cloudflare Worker backed by D1 and never dispatches email. /preview-inbox shows the most recent synthetic rows. Keep the preview owner-only and use example addresses and fictional details.

### Public rollout state

Without a verified delivery configuration the public website deliberately opens
a draft in the visitor's mail app, addressed to the existing published
hello@imkaransangoi.com address. The visitor still sends it themselves.
The public UI only offers direct delivery after the three provider settings
are present and CONTACT_DELIVERY_VERIFIED=1 is set following an end-to-end
owner-owned inbox receipt check. SITES_PRIVATE_PREVIEW=1 is for the
separate restricted review deployment only; never set it on production.

The disabled production adapter currently lives at contact/vercel-contact.mjs
so Vercel does not create an unused public API endpoint. Once delivery is
configured and verified, add api/contact.mjs as a deployment-only entrypoint:

    export { default } from '../contact/vercel-contact.mjs';
