import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
export const visitors=sqliteTable('visitors',{
  uid:text('uid').primaryKey(),
  nickname:text('nickname').notNull(),
  progress:text('progress').notNull(),
  ranking:integer('ranking').notNull().default(0),
  points:integer('points').notNull().default(0),
  modified:integer('modified').notNull()
})
export const matches=sqliteTable('matches',{
 code:text('code').primaryKey(),
 host:text('host').notNull(),
 guest:text('guest'),
 rounds:text('rounds').notNull(),
 first:integer('first').notNull().default(-1),
 second:integer('second').notNull().default(-1),
 expires:integer('expires').notNull()
})
