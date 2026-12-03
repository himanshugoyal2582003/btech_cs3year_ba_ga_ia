# 09. Email Notifications (Brevo Integration)

Project enquiry notifications are handled by `backend/src/utils/mailer.js` using the **Brevo Transactional Email API** (`https://api.brevo.com/v3/smtp/email`).

## Configuration

| Environment Variable | Default / Fallback | Purpose |
| --- | --- | --- |
| `BREVO_API_KEY` | — | Brevo `api-key` HTTP header for authentication |
| `BREVO_FROM_EMAIL` | — | Verified sender email registered in Brevo |
| `BREVO_FROM_NAME` | `'The Angaar Labs'` | Sender display name |
| `STUDIO_EMAIL` | `BREVO_FROM_EMAIL` or `'himanshu.goyal.arain@gmail.com'` | Destination inbox for studio lead notifications |

## Development Console Fallback

In `sendBrevoEmail`, if either `BREVO_API_KEY` or `BREVO_FROM_EMAIL` is missing, no external HTTP request is made. Instead, the mailer logs:

```text
[Brevo:dev] Email skipped (missing BREVO_API_KEY or BREVO_FROM_EMAIL) -> To: <to> | Subject: <subject>
```

and returns `{ delivered: false, mode: 'console' }`. This allows local development and testing without live Brevo credentials.

## Enquiry Notification Workflow (`sendEnquiryNotification`)

Called from both `POST /api/v1/contact` and the AI Concierge `book_project_enquiry` tool:

1. **Studio Alert Email**:
   - Sent to `STUDIO_EMAIL` with `replyTo` set to the client's `enquiry.email`.
   - Subject format: `🔥 New Project Enquiry: <service> (<budget>) — <name>`.
   - Includes both plain-text (`textContent`) and dark-themed HTML (`htmlContent`) containing `name`, `email`, `company`, `service`, `timing`, `budget`, and `message`.
2. **Client Auto-Reply (Best-Effort)**:
   - Sends a confirmation email to `enquiry.email` (`We received your brief — The Angaar Labs`) letting the client know the founders review every brief within 24 hours.
   - Wrapped in its own `try/catch` so a client auto-reply failure logs a warning without discarding the studio notification result.

## Non-Blocking Execution on `/contact`

In `backend/src/routes/contact.routes.js`, `sendEnquiryNotification(enquiry)` is invoked fire-and-forget (`.catch(...)`) after `Enquiry.create(...)` succeeds. This guarantees that third-party email latency or SMTP/API errors never block the HTTP `201` response to the visitor.
