import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'replies'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('tweet_id').unsigned().references('id').inTable('tweets').onDelete('CASCADE')
      table.integer('reply_to').unsigned().references('id').inTable('tweets').onDelete('CASCADE')
    })
  }
  async down() {
    this.schema.dropTable(this.tableName)
  }
}
