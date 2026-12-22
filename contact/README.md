# Contact enquiries via authenticated cPanel SMTP

The public default remains the email-draft flow until there is confirmed inbox receipt. This adapter uses the existing cPanel mailbox and a separate pinned runtime dependency; it does not migrate email, create a mailbox, change DNS, or share any private preview data.

## Server-only configuration
- CONTACT_SMTP_HOST: exact cPanel "Connect Devices" secure outgoing hostname that matches the TLS certificate.
- CONTACT_SMTP_PORT: 465 for implicit TLS (preferred if cPanel offers it) or 587 for required STARTTLS. No port 25, plaintext, or certificate bypass.
- CONTACT_SMTP_USER: full existing mailbox address. This is also the sole From address and envelope sender.
- CONTACT_SMTP_PASSWORD: mailbox credential; store only as a Vercel Secret for the exact tested environment. Never include it in chat, URLs, code, logs or public build variables.
- CONTACT_TO: fixed owner-authorized recipient. The visitor only supplies Reply-To, alongside plain text for the recipient. No attachments or auto-reply.
- CONTACT_CC: optional fixed private mailbox, not derived from visitor input. This authenticated best-effort copy is sent only after primary SMTP acceptance, with the same Message-ID and one fixed CC envelope recipient. Failures leave the primary response unchanged and log only an accepted/unavailable/deadline status. No automatic retries and no inbox-delivery claim from SMTP acceptance. Generic forwarding is unchanged; two successful delivery routes can create two copies.
- CONTACT_ALLOWED_ORIGIN: exact HTTPS origin, no slash.
- CONTACT_SMOKE_TOKEN: temporary random secret (at least 32 characters); environment-specific. Allows a specifically authorized synthetic POST with the x-contact-smoke header while the public UI stays in draft-only mode. Never send token in URLs or set it in browser bundles.
- CONTACT_DELIVERY_VERIFIED: leave unset or 0 until one synthetic receipt and the shared rate limit are verified. Then set to 1 for the intended production environment and redeploy. Remove temporary smoke token.

## Rollout
1. Build in a protected preview with CONTACT_DELIVERY_VERIFIED unset. Confirm direct POST without the smoke token is rejected, and the public draft UX still works. No provider variables or flags are needed for draft-only behavior.
2. Use one synthetic request to /api/contact on the protected preview, with matching Origin and a temporary smoke token. Use a fictional name, `test@example.com`, one of ai/ads/launch/web/other, and a recognizable fictional message. HTTP 201 only confirms SMTP acceptance; confirm the matching UUID actually arrived in the authorized inbox and check the Reply-To. Do not replay ambiguous SMTP results automatically.
3. Configure the Vercel WAF shared fixed-window limit for POST /api/contact, suggested 5 requests per IP per minute (429, not log-only); confirm plan quota before configuring. In-process mailbox/group budgets and duplicate suppression are only secondary protection. SMTP is not globally idempotent and serverless instances do not share state.
4. Enable public direct delivery only after the matching message arrived and the rate limit is verified, then retest production with one owner-approved synthetic enquiry. An email link stays available for manual fallback. Disable/contact rollback without altering DNS or inbox: set CONTACT_DELIVERY_VERIFIED=0 and redeploy, or instant-rollback to last known good deployment.
5. Keep the owner-only ChatGPT Site separate: it uses D1 for sample entries only and never sends this mail.

Local tests: `npm ci --prefix contact/runtime --ignore-scripts --no-audit --no-fund`, `node contact/smtp-check.mjs`, `node portfolio.mjs && node portfolio-check.mjs`.
