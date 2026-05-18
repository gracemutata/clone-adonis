import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'media'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('tweet_id').unsigned().references('id').inTable('tweets').onDelete('CASCADE')

      table.enum('type', ['image', 'video'])
      table.text('url')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
