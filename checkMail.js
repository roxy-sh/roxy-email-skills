const fs = require('fs');
const imaps = require('imap-simple');

// Load credentials from the user's home dir
const credsPath = require('os').homedir() + '/.roxy-email-credentials.json';
const creds = JSON.parse(fs.readFileSync(credsPath, 'utf8'));

const config = { imap: creds.imap };

imaps.connect(config).then((connection) => {
  return connection.openBox('INBOX').then(() => {
    const searchCriteria = ['UNSEEN'];
    const fetchOptions = { bodies: ['HEADER', 'TEXT'], markSeen: false };
    return connection.search(searchCriteria, fetchOptions);
  });
}).then((messages) => {
  if (messages.length === 0) {
    console.log('No new mails.');
  } else {
    messages.forEach(message => {
      const header = message.parts.find(part => part.which === 'HEADER').body;
      console.log('From:', header.from[0]);
      console.log('Subject:', header.subject[0]);
      console.log('Date:', header.date[0]);
    });
  }
  process.exit();
}).catch(err => {
  console.error('Mail check failed:', err);
  process.exit(1);
});
