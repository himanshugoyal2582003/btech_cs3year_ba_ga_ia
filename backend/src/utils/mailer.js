const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';
const { escapeHtml } = require('./html');

async function sendBrevoEmail({ to, subject, htmlContent, textContent, replyTo }) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_FROM_EMAIL;
  const senderName = process.env.BREVO_FROM_NAME || 'The Angaar Labs';

  if (!apiKey || !senderEmail) {
    console.log(`[Brevo:dev] Email skipped (missing BREVO_API_KEY or BREVO_FROM_EMAIL) -> To: ${to} | Subject: ${subject}`);
    return { delivered: false, mode: 'console' };
  }

  const payload = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: to }],
    subject,
    htmlContent,
    textContent,
  };

  if (replyTo) {
    payload.replyTo = { email: replyTo };
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Brevo API error (${response.status}): ${errorText}`);
  }

  const result = await response.json();
  return { delivered: true, mode: 'brevo', messageId: result.messageId };
}

async function sendEnquiryNotification(enquiry) {
  const studioEmail =
    process.env.STUDIO_EMAIL || process.env.BREVO_FROM_EMAIL || 'himanshu.goyal.arain@gmail.com';
  const name = escapeHtml(enquiry.name);
  const email = escapeHtml(enquiry.email);
  const company = escapeHtml(enquiry.company || 'N/A');
  const service = escapeHtml(enquiry.service);
  const timing = escapeHtml(enquiry.timing || 'Flexible');
  const budget = escapeHtml(enquiry.budget);
  const message = escapeHtml(enquiry.message);

  // 1. Notify the studio
  const studioRes = await sendBrevoEmail({
    to: studioEmail,
    replyTo: enquiry.email,
    subject: `🔥 New Project Enquiry: ${enquiry.service} (${enquiry.budget}) — ${enquiry.name}`,
    textContent: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Company: ${enquiry.company || 'N/A'}`,
      `Service: ${enquiry.service}`,
      `Preferred Timing: ${enquiry.timing || 'Flexible'}`,
      `Budget: ${enquiry.budget}`,
      '',
      'Requirements / Message:',
      enquiry.message,
    ].join('\n'),
    htmlContent: `
      <div style="font-family:Inter,Arial,sans-serif;background:#0C0A09;color:#F5F5F4;padding:28px;border-radius:12px;border:1px solid #292524;">
        <h2 style="color:#F2660A;margin-top:0;">New Project Enquiry — The Angaar Labs</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Preferred Timing:</strong> ${timing}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <hr style="border-color:#292524;margin:16px 0;" />
        <p style="white-space:pre-line;"><strong>Requirements / Brief:</strong><br/>${message}</p>
      </div>
    `,
  });

  // 2. Auto-reply confirmation to the client (best-effort)
  try {
    await sendBrevoEmail({
      to: enquiry.email,
      subject: `We received your brief — The Angaar Labs`,
      textContent: `Hi ${enquiry.name},\n\nThanks for reaching out to The Angaar Labs about ${enquiry.service}. Our team will review your brief and reply within 24 hours.\n\n— The Angaar Labs`,
      htmlContent: `
        <div style="font-family:Inter,Arial,sans-serif;background:#0C0A09;color:#F5F5F4;padding:28px;border-radius:12px;border:1px solid #292524;">
          <h2 style="color:#FF8A1E;margin-top:0;">Thanks, ${name}!</h2>
          <p>We received your enquiry for <strong>${service}</strong> (${budget}).</p>
          <p>Our founders (Naman & DK) review every brief personally and will get back to you within <strong>24 hours</strong> with next steps.</p>
          <p style="margin-top:24px;color:#A8A29E;font-size:13px;">— The Angaar Labs · Mathura, India</p>
        </div>
      `,
    });
  } catch (autoReplyErr) {
    console.warn('Brevo auto-reply warning:', autoReplyErr.message);
  }

  return studioRes;
}

module.exports = { sendBrevoEmail, sendEnquiryNotification };
