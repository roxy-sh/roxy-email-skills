# Roxy Email Skills

Credential-free Node.js scripts for automating IMAP mail checking & SMTP mail sending.

## Security
- **NO credentials in code or repo!**
- Store real secrets as `~/.roxy-email-credentials.json` (never checked in)
- Example config: `example.roxy-email-credentials.json`

## Features
- Check new (unread) email via IMAP
- Send emails via SMTP
- Easy to extend for more providers

## How to Use
1. Copy the example config file to `~/.roxy-email-credentials.json` and fill with real values.
2. Run the scripts as needed.
