import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('name')
      table.string('username').unique()
      table.string('email').unique()
      table.string('password')

      table.string('phone')
      table.text('profile_picture')
      table.text('bio')
      table.string('location')
      table.string('website')

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.integer('followers').defaultTo(0)
      table.integer('following').defaultTo(0)
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
