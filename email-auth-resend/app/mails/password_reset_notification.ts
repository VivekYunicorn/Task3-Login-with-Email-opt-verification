import { BaseMail } from '@adonisjs/mail'

export default class OtpMail extends BaseMail {
  constructor(private otp: string, private email: string) {
    super()
  }

  public from = process.env.SMTP_FROM!
  public subject = 'Your Verification OTP'

  public prepare() {
    this.message.to(this.email)

    this.message.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Verify Your Email</title>
        <style>
          body { font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
          .header { background: #3b82f6; color: white; padding: 30px; text-align: center; }
          .content { padding: 40px; text-align: center; }
          .otp { font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #1e40af; margin: 20px 0; }
          .footer { background: #f0f0f0; padding: 20px; text-align: center; font-size: 14px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Email Verification</h1>
          </div>
          <div class="content">
            <p>Hello!</p>
            <p>Use the following OTP to verify your email:</p>
            <div class="otp">${this.otp}</div>
            <p>This code is valid for <strong>10 minutes</strong>.</p>
            <p>If you didn't request this, please ignore this email.</p>
          </div>
          <div class="footer">
            <p>&copy; 2026 Your App Name. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `)
  }
}