import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import type{ BelongsTo } from '@adonisjs/lucid/types/relations'
import { belongsTo } from '@adonisjs/lucid/orm'
import User from './user.js'
export default class AuthToken extends BaseModel {
  @column({ isPrimary: true })
  public id! :number

  @column()
  public userId!: number

  @column()
  public token!: string

  @column()
  public type!: 'otp' | 'reset'

  @column.dateTime()
  public expiresAt!: DateTime

  @column.dateTime({ autoCreate: true })
  public createdAt!: DateTime

  @belongsTo(() => User)
  public user!: BelongsTo<typeof User>
}