import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`stays_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stays_blocks_press_enquiries_contacts_order_idx\` ON \`stays_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_press_enquiries_contacts_parent_id_idx\` ON \`stays_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`dining_blocks_press_enquiries_contacts_order_idx\` ON \`dining_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_press_enquiries_contacts_parent_id_idx\` ON \`dining_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`wellness_blocks_press_enquiries_contacts_order_idx\` ON \`wellness_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_press_enquiries_contacts_parent_id_idx\` ON \`wellness_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`experiences_blocks_press_enquiries_contacts_order_idx\` ON \`experiences_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_press_enquiries_contacts_parent_id_idx\` ON \`experiences_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_blocks_press_enquiries_contacts_order_idx\` ON \`events_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_press_enquiries_contacts_parent_id_idx\` ON \`events_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journeys_blocks_press_enquiries_contacts_order_idx\` ON \`journeys_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_press_enquiries_contacts_parent_id_idx\` ON \`journeys_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`offers_blocks_press_enquiries_contacts_order_idx\` ON \`offers_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_press_enquiries_contacts_parent_id_idx\` ON \`offers_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journal_blocks_press_enquiries_contacts_order_idx\` ON \`journal_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_press_enquiries_contacts_parent_id_idx\` ON \`journal_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email' NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`our_story_blocks_press_enquiries_contacts_order_idx\` ON \`our_story_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_press_enquiries_contacts_parent_id_idx\` ON \`our_story_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email',
  	\`value\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_press_enquiries_contacts_order_idx\` ON \`pages_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_press_enquiries_contacts_parent_id_idx\` ON \`pages_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_press_enquiries_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'email',
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_press_enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_press_enquiries_contacts_order_idx\` ON \`_pages_v_blocks_press_enquiries_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_press_enquiries_contacts_parent_id_idx\` ON \`_pages_v_blocks_press_enquiries_contacts\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`stays_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`dining_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`events_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`journal_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_press_enquiries\` DROP COLUMN \`email\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`stays_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_press_enquiries_contacts\`;`)
  await db.run(sql`ALTER TABLE \`stays_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`dining_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`events_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`journal_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_press_enquiries\` ADD \`email\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_press_enquiries\` ADD \`email\` text;`)
}
