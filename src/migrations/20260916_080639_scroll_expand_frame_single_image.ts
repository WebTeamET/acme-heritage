import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`stays_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_scroll_expand_frame_images\`;`)
  await db.run(sql`ALTER TABLE \`stays_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`stays_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`stays_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_image_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_image_mobile_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`stays_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`dining_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`dining_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`dining_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_image_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_image_mobile_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`dining_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_image_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_image_mobile_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_image_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_image_mobile_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`events_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`events_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`events_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_image_idx\` ON \`events_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_image_mobile_idx\` ON \`events_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`events_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_image_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_image_mobile_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`offers_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`offers_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_image_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_image_mobile_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`offers_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`journal_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`journal_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`journal_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_image_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_image_mobile_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`journal_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_scroll_expand_frame\` ADD \`image_id\` integer NOT NULL REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_image_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_image_mobile_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_scroll_expand_frame\` ADD \`image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_image_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_image_mobile_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`pages_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_scroll_expand_frame\` ADD \`image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_scroll_expand_frame\` ADD \`image_mobile_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_scroll_expand_frame\` ADD \`expand_image\` integer DEFAULT true;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_image_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_image_mobile_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`image_mobile_id\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_scroll_expand_frame\` DROP COLUMN \`expand_last_image\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`stays_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_images_order_idx\` ON \`stays_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`stays_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_images_image_idx\` ON \`stays_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`stays_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_images_order_idx\` ON \`dining_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`dining_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_images_image_idx\` ON \`dining_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`dining_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_images_order_idx\` ON \`wellness_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`wellness_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_images_image_idx\` ON \`wellness_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`wellness_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_images_order_idx\` ON \`experiences_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`experiences_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_images_image_idx\` ON \`experiences_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_images_image_mobi_idx\` ON \`experiences_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_images_order_idx\` ON \`events_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`events_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_images_image_idx\` ON \`events_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`events_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_images_order_idx\` ON \`journeys_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`journeys_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_images_image_idx\` ON \`journeys_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`journeys_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_images_order_idx\` ON \`offers_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`offers_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_images_image_idx\` ON \`offers_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`offers_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_images_order_idx\` ON \`journal_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`journal_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_images_image_idx\` ON \`journal_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`journal_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_images_order_idx\` ON \`our_story_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`our_story_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_images_image_idx\` ON \`our_story_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`our_story_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`image_mobile_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_images_order_idx\` ON \`pages_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`pages_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_images_image_idx\` ON \`pages_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`pages_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_scroll_expand_frame_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`image_mobile_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_scroll_expand_frame\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_images_order_idx\` ON \`_pages_v_blocks_scroll_expand_frame_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_images_parent_id_idx\` ON \`_pages_v_blocks_scroll_expand_frame_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_images_image_idx\` ON \`_pages_v_blocks_scroll_expand_frame_images\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_images_image_mobile_idx\` ON \`_pages_v_blocks_scroll_expand_frame_images\` (\`image_mobile_id\`);`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_stays_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_stays_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`stays_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`stays_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_stays_blocks_scroll_expand_frame\` RENAME TO \`stays_blocks_scroll_expand_frame\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_order_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_parent_id_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_path_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`stays_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_dining_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_dining_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`dining_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_dining_blocks_scroll_expand_frame\` RENAME TO \`dining_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_order_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_parent_id_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_path_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`dining_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_wellness_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_wellness_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`wellness_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_wellness_blocks_scroll_expand_frame\` RENAME TO \`wellness_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_order_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_parent_id_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_path_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`wellness_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_experiences_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_experiences_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`experiences_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_experiences_blocks_scroll_expand_frame\` RENAME TO \`experiences_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_order_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_parent_id_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_path_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`experiences_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_events_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_events_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`events_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_events_blocks_scroll_expand_frame\` RENAME TO \`events_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_order_idx\` ON \`events_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_parent_id_idx\` ON \`events_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_path_idx\` ON \`events_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`events_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journeys_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journeys_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journeys_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_journeys_blocks_scroll_expand_frame\` RENAME TO \`journeys_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_order_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_parent_id_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_path_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`journeys_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_offers_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_offers_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`offers_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_offers_blocks_scroll_expand_frame\` RENAME TO \`offers_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_order_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_parent_id_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_path_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`offers_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journal_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journal_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journal_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_journal_blocks_scroll_expand_frame\` RENAME TO \`journal_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_order_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_parent_id_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_path_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`journal_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_our_story_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_our_story_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`our_story_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_our_story_blocks_scroll_expand_frame\` RENAME TO \`our_story_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_order_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_parent_id_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_path_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`our_story_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_pages_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_pages_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`pages_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new_pages_blocks_scroll_expand_frame\` RENAME TO \`pages_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_order_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_parent_id_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_path_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`pages_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`__new__pages_v_blocks_scroll_expand_frame\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`description\` text,
  	\`cta_style\` text DEFAULT 'text',
  	\`cta_variant\` text DEFAULT 'filled',
  	\`cta_enable_mobile_styling\` integer DEFAULT false,
  	\`cta_mobile_style\` text,
  	\`cta_mobile_variant\` text,
  	\`cta_label\` text,
  	\`cta_action_type\` text DEFAULT 'link',
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
  	\`cta_form_id\` integer,
  	\`cta_new_tab\` integer DEFAULT false,
  	\`expand_last_image\` integer DEFAULT true,
  	\`custom_id\` text,
  	\`custom_class\` text,
  	\`desktop_styling_desktop_padding_top\` text,
  	\`desktop_styling_desktop_padding_bottom\` text,
  	\`desktop_styling_desktop_margin_top\` text,
  	\`desktop_styling_desktop_margin_bottom\` text,
  	\`mobile_styling_mobile_padding_top\` text,
  	\`mobile_styling_mobile_padding_bottom\` text,
  	\`mobile_styling_mobile_margin_top\` text,
  	\`mobile_styling_mobile_margin_bottom\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new__pages_v_blocks_scroll_expand_frame\`("_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "_uuid", "block_name") SELECT "_order", "_parent_id", "_path", "id", "heading", "description", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "expand_last_image", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "_uuid", "block_name" FROM \`_pages_v_blocks_scroll_expand_frame\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_scroll_expand_frame\`;`)
  await db.run(sql`ALTER TABLE \`__new__pages_v_blocks_scroll_expand_frame\` RENAME TO \`_pages_v_blocks_scroll_expand_frame\`;`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_order_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_parent_id_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_path_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_scroll_expand_frame_cta_cta_form_idx\` ON \`_pages_v_blocks_scroll_expand_frame\` (\`cta_form_id\`);`)
}
