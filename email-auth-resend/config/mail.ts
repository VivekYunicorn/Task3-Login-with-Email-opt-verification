import env from '#start/env'
import { defineConfig, transports } from '@adonisjs/mail'

const smtpHost = env.get('SMTP_HOST')
const smtpPort = env.get('SMTP_PORT', '587')
const smtpUsername = env.get('SMTP_USERNAME')
const smtpPassword = env.get('SMTP_PASSWORD')

if (!smtpHost || !smtpUsername || !smtpPassword) {
  throw new Error('Missing SMTP credentials in .env file')
}

export default defineConfig({
  default: 'smtp',

  mailers: {
    smtp: transports.smtp({
      host: smtpHost,
      port: Number(smtpPort),
      secure: smtpPort === '465', 

      auth: {
        type: 'login' as const,  
        user: smtpUsername,
        pass: smtpPassword,
      },

      tls: {
        rejectUnauthorized: false,
      },
    }),
  },
})