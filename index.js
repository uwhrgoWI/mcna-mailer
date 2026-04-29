const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({ origin: '*' })); // sau khi test xong đổi thành domain mcna.vn

const transporter = nodemailer.createTransport({
  host: 'smtp.office365.com',
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

app.get('/ping', (_, res) => res.json({ status: 'ok' }));

app.post('/send-email', async (req, res) => {
  const { to, toName, subject, body } = req.body;
  if (!to || !subject || !body)
    return res.status(400).json({ ok: false, error: 'Thiếu thông tin' });

  try {
    await transporter.sendMail({
      from: `"MCNA Technology School" <${process.env.SMTP_USER}>`,
      to: toName ? `"${toName}" <${to}>` : to,
      subject,
      text: body
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(process.env.PORT || 3001, () =>
  console.log('MCNA Mailer running'));
