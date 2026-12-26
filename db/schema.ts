import {sqliteTable,text,integer,index} from 'drizzle-orm/sqlite-core';
export const clients = sqliteTable('clients',{
 id:text('id').primaryKey(), owner:text('owner').notNull(), name:text('name').notNull(), industry:text('industry').notNull().default(''), website:text('website').notNull().default(''), contact:text('contact').notNull().default(''), status:text('status').notNull().default('prospect'), scope:text('scope').notNull().default(''), notes:text('notes').notNull().default(''), created:text('created').notNull(), updated:text('updated').notNull()
},t=>[index('clients_owner_idx').on(t.owner)]);
export const records = sqliteTable('records',{
 id:text('id').primaryKey(), owner:text('owner').notNull(), clientId:text('client_id').notNull().references(()=>clients.id), kind:text('kind').notNull(), name:text('name').notNull(), status:text('status').notNull(), detail:text('detail').notNull().default(''), amount:integer('amount'), date:text('date').notNull().default(''), reference:text('reference').notNull().default(''), created:text('created').notNull(), updated:text('updated').notNull()
},t=>[index('records_owner_client_idx').on(t.owner,t.clientId)]);
