// ═══════════════════════════════════════════════════════════
// Netlify Function — /api/contact
// Handles contact form POSTs and can forward to any email
// service you add later (Resend, SendGrid, etc.)
// ═══════════════════════════════════════════════════════════

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    // Parse URL-encoded or JSON body
    let data = {};
    const ct = event.headers['content-type'] || '';

    if (ct.includes('application/json')) {
      data = JSON.parse(event.body);
    } else {
      // URL-encoded (Netlify Forms native format)
      const params = new URLSearchParams(event.body);
      params.forEach((v, k) => { data[k] = v; });
    }

    const { name, email, subject, message } = data;

    // Basic server-side validation
    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid email address' })
      };
    }

    // ── Optional: add Resend / SendGrid here later ────────
    // Example with Resend (free 3000 emails/month):
    //
    // const { Resend } = require('resend');
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'portfolio@tanishved.netlify.app',
    //   to: 'tanishvedreddyk@outlook.com',
    //   subject: `Portfolio contact: ${subject || 'New message'}`,
    //   text: `From: ${name} <${email}>\n\n${message}`
    // });
    // ─────────────────────────────────────────────────────

    console.log('Contact form submission:', { name, email, subject: subject || '(none)', ts: new Date().toISOString() });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true })
    };

  } catch (err) {
    console.error('contact function error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
