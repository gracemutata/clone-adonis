import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tweets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')

      table.text('content')

      table.integer('likes').defaultTo(0)
      table.integer('retweets').defaultTo(0)

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.integer('reply_to')
        .unsigned()
        .references('id')
        .inTable('tweets')
        .onDelete('SET NULL')
        .nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
