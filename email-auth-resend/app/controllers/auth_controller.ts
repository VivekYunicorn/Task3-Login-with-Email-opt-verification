import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import AuthToken from '#models/auth_token'
import { DateTime } from 'luxon'
import OtpMail from '#mails/otp_notification'
import PasswordResetMail from '#mails/password_reset_notification'
import Mail from '@adonisjs/mail/services/main'
import { randomBytes } from 'node:crypto'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const { email, password, name} = request.only(['email', 'password','name'])

    const user = await User.create({ email, password, fullName:name,isVerified: false })

    const otp = Math.floor(100000 + Math.random() * 900000).toString()

    await AuthToken.create({
      userId: user.id,
      token: otp,
      type: 'otp',
      expiresAt: DateTime.now().plus({ minutes: 10 }), 
    })

    await Mail.sendLater(new OtpMail(otp, email))

    return response.created({ message: 'OTP sent to your email.' })
  }

  async verifyOtp({ request, response }: HttpContext) {
    const { email, otp } = request.only(['email', 'otp'])
    const user = await User.findByOrFail('email', email)

    const now = DateTime.now().toSQL()

    const tokenRecord = await AuthToken.query()
      .where('userId', user.id)
      .where('token', otp)
      .where('type', 'otp')
      .where('expiresAt', '>', now!) 
      .first()

    if (!tokenRecord) {
      return response.badRequest({ error: 'Invalid or expired OTP' })
    }

    user.isVerified = true
    await user.save()
    await tokenRecord.delete()

    const accessToken = await User.accessTokens.create(user)

    return response.ok({
      message: 'Email verified!',
      token: accessToken.value!.release(), 
      user: { id: user.id, email: user.email },
    })
  }

  async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    try {
      const user = await User.verifyCredentials(email, password)

      if (!user.isVerified) {
        return response.forbidden({ error: 'Verify your email first' })
      }

      const accessToken = await User.accessTokens.create(user)

      return response.ok({
        token: accessToken.value!.release(),
        expiresAt: accessToken.expiresAt,
      })
    } catch {
      return response.unauthorized({ error: 'Invalid credentials' })
    }
  }

  async forgotPassword({ request, response }: HttpContext) {
    const { email } = request.only(['email'])
    const user = await User.findBy('email', email)

    if (!user) {
      return response.ok({ message: 'If email exists, reset link sent.' })
    }

    const resetToken = randomBytes(32).toString('hex')

    await AuthToken.create({
      userId: user.id,
      token: resetToken,
      type: 'reset',
      expiresAt: DateTime.now().plus({ hours: 1 }),
    })

    await Mail.sendLater(new PasswordResetMail(resetToken, email))

    return response.ok({ message: 'If email exists, reset link sent.' })
  }

  async resetPassword({ request, response }: HttpContext) {
    const { token, password } = request.only(['token', 'password'])
    const now = DateTime.now().toSQL()

    const tokenRecord = await AuthToken.query()
      .where('token', token)
      .where('type', 'reset')
      .where('expiresAt', '>', now!)
      .first()

    if (!tokenRecord) {
      return response.badRequest({ error: 'Invalid or expired token' })
    }

    const user = await User.findOrFail(tokenRecord.userId)
    user.password = password
    await user.save()
    await tokenRecord.delete()

    return response.ok({ message: 'Password reset successful' })
  }
}