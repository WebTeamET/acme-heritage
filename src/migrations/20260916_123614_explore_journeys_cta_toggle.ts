import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_stays_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_stays_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_stays_exp_journeys_journeys\` RENAME TO \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_order_idx\` ON \`stays_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_parent_id_idx\` ON \`stays_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_image_idx\` ON \`stays_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_mobile_image_idx\` ON \`stays_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_dining_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_dining_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_dining_exp_journeys_journeys\` RENAME TO \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_order_idx\` ON \`dining_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_parent_id_idx\` ON \`dining_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_image_idx\` ON \`dining_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_mobile_image_idx\` ON \`dining_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_wellness_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_wellness_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_wellness_exp_journeys_journeys\` RENAME TO \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_order_idx\` ON \`wellness_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_parent_id_idx\` ON \`wellness_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_image_idx\` ON \`wellness_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_mobile_image_idx\` ON \`wellness_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_experiences_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_experiences_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_experiences_exp_journeys_journeys\` RENAME TO \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_order_idx\` ON \`experiences_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_parent_id_idx\` ON \`experiences_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_image_idx\` ON \`experiences_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_mobile_image_idx\` ON \`experiences_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_events_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_events_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`events_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`events_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_events_exp_journeys_journeys\` RENAME TO \`events_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_order_idx\` ON \`events_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_parent_id_idx\` ON \`events_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_image_idx\` ON \`events_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_mobile_image_idx\` ON \`events_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journeys_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journeys_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_journeys_exp_journeys_journeys\` RENAME TO \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_order_idx\` ON \`journeys_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_parent_id_idx\` ON \`journeys_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_image_idx\` ON \`journeys_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_mobile_image_idx\` ON \`journeys_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_offers_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_offers_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_offers_exp_journeys_journeys\` RENAME TO \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_order_idx\` ON \`offers_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_parent_id_idx\` ON \`offers_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_image_idx\` ON \`offers_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_mobile_image_idx\` ON \`offers_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journal_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journal_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_journal_exp_journeys_journeys\` RENAME TO \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_order_idx\` ON \`journal_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_parent_id_idx\` ON \`journal_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_image_idx\` ON \`journal_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_mobile_image_idx\` ON \`journal_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_our_story_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`show_cta\` integer DEFAULT false,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_our_story_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "show_cta", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_our_story_exp_journeys_journeys\` RENAME TO \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_order_idx\` ON \`our_story_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_parent_id_idx\` ON \`our_story_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_image_idx\` ON \`our_story_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_mobile_image_idx\` ON \`our_story_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_exp_journeys_journeys\` ADD \`show_cta\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`__pages_v_exp_journeys_v_journeys\` ADD \`show_cta\` integer DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_stays_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_stays_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_stays_exp_journeys_journeys\` RENAME TO \`stays_exp_journeys_journeys\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_order_idx\` ON \`stays_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_parent_id_idx\` ON \`stays_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_image_idx\` ON \`stays_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_exp_journeys_journeys_mobile_image_idx\` ON \`stays_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_dining_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_dining_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_dining_exp_journeys_journeys\` RENAME TO \`dining_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_order_idx\` ON \`dining_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_parent_id_idx\` ON \`dining_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_image_idx\` ON \`dining_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_exp_journeys_journeys_mobile_image_idx\` ON \`dining_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_wellness_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_wellness_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_wellness_exp_journeys_journeys\` RENAME TO \`wellness_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_order_idx\` ON \`wellness_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_parent_id_idx\` ON \`wellness_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_image_idx\` ON \`wellness_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_exp_journeys_journeys_mobile_image_idx\` ON \`wellness_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_experiences_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_experiences_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_experiences_exp_journeys_journeys\` RENAME TO \`experiences_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_order_idx\` ON \`experiences_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_parent_id_idx\` ON \`experiences_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_image_idx\` ON \`experiences_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_exp_journeys_journeys_mobile_image_idx\` ON \`experiences_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_events_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_events_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`events_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`events_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_events_exp_journeys_journeys\` RENAME TO \`events_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_order_idx\` ON \`events_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_parent_id_idx\` ON \`events_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_image_idx\` ON \`events_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_exp_journeys_journeys_mobile_image_idx\` ON \`events_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journeys_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journeys_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_journeys_exp_journeys_journeys\` RENAME TO \`journeys_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_order_idx\` ON \`journeys_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_parent_id_idx\` ON \`journeys_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_image_idx\` ON \`journeys_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_exp_journeys_journeys_mobile_image_idx\` ON \`journeys_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_offers_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_offers_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_offers_exp_journeys_journeys\` RENAME TO \`offers_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_order_idx\` ON \`offers_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_parent_id_idx\` ON \`offers_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_image_idx\` ON \`offers_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_exp_journeys_journeys_mobile_image_idx\` ON \`offers_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journal_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journal_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_journal_exp_journeys_journeys\` RENAME TO \`journal_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_order_idx\` ON \`journal_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_parent_id_idx\` ON \`journal_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_image_idx\` ON \`journal_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_exp_journeys_journeys_mobile_image_idx\` ON \`journal_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_our_story_exp_journeys_journeys\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`mobile_image_id\` integer,
  	\`nights\` text NOT NULL,
  	\`title\` text NOT NULL,
  	\`destination\` text,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
  	\`cta_new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`mobile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_exp_journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_our_story_exp_journeys_journeys\`("_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab") SELECT "_order", "_parent_id", "id", "image_id", "mobile_image_id", "nights", "title", "destination", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab" FROM \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`DROP TABLE \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`ALTER TABLE \`__new_our_story_exp_journeys_journeys\` RENAME TO \`our_story_exp_journeys_journeys\`;`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_order_idx\` ON \`our_story_exp_journeys_journeys\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_parent_id_idx\` ON \`our_story_exp_journeys_journeys\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_image_idx\` ON \`our_story_exp_journeys_journeys\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_exp_journeys_journeys_mobile_image_idx\` ON \`our_story_exp_journeys_journeys\` (\`mobile_image_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_exp_journeys_journeys\` DROP COLUMN \`show_cta\`;`)
  await db.run(sql`ALTER TABLE \`__pages_v_exp_journeys_v_journeys\` DROP COLUMN \`show_cta\`;`)
}
