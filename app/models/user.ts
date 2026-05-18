import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { column, beforeSave } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

/**
 * User model represents a user in the application.
 * It extends UserSchema and includes authentication capabilities
 * through the withAuthFinder mixin.
 */
export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare username: string

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({
    autoCreate: true,
    autoUpdate: true,
  })
  declare updatedAt: DateTime

  @beforeSave()
  static async hashPassword(user: any) {
    if (user.$dirty.password) {
      user.password = await hash.make(user.password)
    }
  }
  /**
   * VERIFY PASSWORD
   */
  async verifyPassword(password: string) {
    return hash.verify(this.password, password)
  }
}
