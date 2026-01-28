const fs = require('fs');
const nodemailer = require('nodemailer');
const os = require('os');

// Load credentials from the user's home dir
const credsPath = os.homedir() + '/.roxy-email-credentials.json';
const creds = JSON.parse(fs.readFileSync(credsPath, 'utf8'));

const transporter = nodemailer.createTransport({
  host: creds.smtp.host,
  port: creds.smtp.port,
  secure: creds.smtp.secure, // true for 465, false for 587/STARTTLS
  auth: {
    user: creds.smtp.user,
    pass: creds.smtp.password
  },
  tls: { rejectUnauthorized: false }
});

const mailOptions = {
  from: `Roxy <${creds.smtp.user}>`,
  to: 'd.rahaeuser@gmail.com', // change to any recipient
  subject: 'Hello from Roxy Email Skills!',
  text: 'Mail sending works and secrets are safe.'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    return console.log('Send error:', error);
  }
  console.log('Message sent: ' + info.response);
  process.exit();
});
