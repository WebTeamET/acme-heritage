import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`stays_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stays_blocks_enquiry_form_order_idx\` ON \`stays_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_enquiry_form_parent_id_idx\` ON \`stays_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_enquiry_form_path_idx\` ON \`stays_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_enquiry_form_form_idx\` ON \`stays_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_enquiry_form_image_idx\` ON \`stays_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`dining_blocks_enquiry_form_order_idx\` ON \`dining_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_enquiry_form_parent_id_idx\` ON \`dining_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_enquiry_form_path_idx\` ON \`dining_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_enquiry_form_form_idx\` ON \`dining_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_enquiry_form_image_idx\` ON \`dining_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`wellness_blocks_enquiry_form_order_idx\` ON \`wellness_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_enquiry_form_parent_id_idx\` ON \`wellness_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_enquiry_form_path_idx\` ON \`wellness_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_enquiry_form_form_idx\` ON \`wellness_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_enquiry_form_image_idx\` ON \`wellness_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`experiences_blocks_enquiry_form_order_idx\` ON \`experiences_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_enquiry_form_parent_id_idx\` ON \`experiences_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_enquiry_form_path_idx\` ON \`experiences_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_enquiry_form_form_idx\` ON \`experiences_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_enquiry_form_image_idx\` ON \`experiences_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_blocks_enquiry_form_order_idx\` ON \`events_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_enquiry_form_parent_id_idx\` ON \`events_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_enquiry_form_path_idx\` ON \`events_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_enquiry_form_form_idx\` ON \`events_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_enquiry_form_image_idx\` ON \`events_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journeys_blocks_enquiry_form_order_idx\` ON \`journeys_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_enquiry_form_parent_id_idx\` ON \`journeys_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_enquiry_form_path_idx\` ON \`journeys_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_enquiry_form_form_idx\` ON \`journeys_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_enquiry_form_image_idx\` ON \`journeys_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`offers_blocks_enquiry_form_order_idx\` ON \`offers_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_enquiry_form_parent_id_idx\` ON \`offers_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_enquiry_form_path_idx\` ON \`offers_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_enquiry_form_form_idx\` ON \`offers_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_enquiry_form_image_idx\` ON \`offers_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journal_blocks_enquiry_form_order_idx\` ON \`journal_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_enquiry_form_parent_id_idx\` ON \`journal_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_enquiry_form_path_idx\` ON \`journal_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_enquiry_form_form_idx\` ON \`journal_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_enquiry_form_image_idx\` ON \`journal_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer NOT NULL,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`our_story_blocks_enquiry_form_order_idx\` ON \`our_story_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_enquiry_form_parent_id_idx\` ON \`our_story_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_enquiry_form_path_idx\` ON \`our_story_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_enquiry_form_form_idx\` ON \`our_story_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_enquiry_form_image_idx\` ON \`our_story_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`form_id\` integer,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_enquiry_form_order_idx\` ON \`pages_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_enquiry_form_parent_id_idx\` ON \`pages_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_enquiry_form_path_idx\` ON \`pages_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_enquiry_form_form_idx\` ON \`pages_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_enquiry_form_image_idx\` ON \`pages_blocks_enquiry_form\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_enquiry_form\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`form_id\` integer,
  	\`image_id\` integer,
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
  	FOREIGN KEY (\`form_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_enquiry_form_order_idx\` ON \`_pages_v_blocks_enquiry_form\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_enquiry_form_parent_id_idx\` ON \`_pages_v_blocks_enquiry_form\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_enquiry_form_path_idx\` ON \`_pages_v_blocks_enquiry_form\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_enquiry_form_form_idx\` ON \`_pages_v_blocks_enquiry_form\` (\`form_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_enquiry_form_image_idx\` ON \`_pages_v_blocks_enquiry_form\` (\`image_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`stays_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_enquiry_form\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_enquiry_form\`;`)
}
