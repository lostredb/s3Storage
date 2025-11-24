import  * as pg from 'drizzle-orm/pg-core'
import { commonFields } from './utils'
import { user } from './auth-schema'
import { relations } from 'drizzle-orm'
export * from './auth-schema'

export const files = pg.pgTable('files', {
    ...commonFields,
    filename: pg
        .varchar('filename', { length: 255 })
        .notNull(),
    fileSize: pg
        .integer('file_size')
        .notNull(),
    contentType: pg
        .varchar('content_type', { length: 255 })
        .notNull(),
    ownerId: pg
        .varchar('owner_id', {length: 255})
        .notNull()
        .references(() => user.id),
    createdAt: pg
        .timestamp('created_at')
        .notNull()
        .defaultNow()
})

export const fileToUserRelation = relations(files, ({one}) => ({
    user: one(user, {
        fields: [files.ownerId],
        references: [user.id]
    })
}))