import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`stays_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_stories_order_idx\` ON \`stays_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_stories_parent_id_idx\` ON \`stays_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_stories_journal_idx\` ON \`stays_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_stories_image_idx\` ON \`stays_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_stories_image_mobile_idx\` ON \`stays_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`stays_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_order_idx\` ON \`stays_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_parent_id_idx\` ON \`stays_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_path_idx\` ON \`stays_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_journal_listing_cta_cta_form_idx\` ON \`stays_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_stories_order_idx\` ON \`dining_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_stories_parent_id_idx\` ON \`dining_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_stories_journal_idx\` ON \`dining_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_stories_image_idx\` ON \`dining_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_stories_image_mobile_idx\` ON \`dining_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_order_idx\` ON \`dining_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_parent_id_idx\` ON \`dining_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_path_idx\` ON \`dining_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_journal_listing_cta_cta_form_idx\` ON \`dining_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_stories_order_idx\` ON \`wellness_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_stories_parent_id_idx\` ON \`wellness_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_stories_journal_idx\` ON \`wellness_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_stories_image_idx\` ON \`wellness_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_stories_image_mobile_idx\` ON \`wellness_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_order_idx\` ON \`wellness_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_parent_id_idx\` ON \`wellness_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_path_idx\` ON \`wellness_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_journal_listing_cta_cta_form_idx\` ON \`wellness_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_stories_order_idx\` ON \`experiences_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_stories_parent_id_idx\` ON \`experiences_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_stories_journal_idx\` ON \`experiences_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_stories_image_idx\` ON \`experiences_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_stories_image_mobile_idx\` ON \`experiences_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_order_idx\` ON \`experiences_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_parent_id_idx\` ON \`experiences_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_path_idx\` ON \`experiences_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_journal_listing_cta_cta_form_idx\` ON \`experiences_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_stories_order_idx\` ON \`events_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_stories_parent_id_idx\` ON \`events_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_stories_journal_idx\` ON \`events_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_stories_image_idx\` ON \`events_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_stories_image_mobile_idx\` ON \`events_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_order_idx\` ON \`events_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_parent_id_idx\` ON \`events_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_path_idx\` ON \`events_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_journal_listing_cta_cta_form_idx\` ON \`events_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_stories_order_idx\` ON \`journeys_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_stories_parent_id_idx\` ON \`journeys_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_stories_journal_idx\` ON \`journeys_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_stories_image_idx\` ON \`journeys_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_stories_image_mobile_idx\` ON \`journeys_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_order_idx\` ON \`journeys_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_parent_id_idx\` ON \`journeys_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_path_idx\` ON \`journeys_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_journal_listing_cta_cta_form_idx\` ON \`journeys_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_stories_order_idx\` ON \`offers_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_stories_parent_id_idx\` ON \`offers_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_stories_journal_idx\` ON \`offers_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_stories_image_idx\` ON \`offers_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_stories_image_mobile_idx\` ON \`offers_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_order_idx\` ON \`offers_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_parent_id_idx\` ON \`offers_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_path_idx\` ON \`offers_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_journal_listing_cta_cta_form_idx\` ON \`offers_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_stories_order_idx\` ON \`journal_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_stories_parent_id_idx\` ON \`journal_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_stories_journal_idx\` ON \`journal_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_stories_image_idx\` ON \`journal_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_stories_image_mobile_idx\` ON \`journal_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_order_idx\` ON \`journal_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_parent_id_idx\` ON \`journal_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_path_idx\` ON \`journal_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_journal_listing_cta_cta_form_idx\` ON \`journal_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`image_mobile_id\` integer,
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`category\` text NOT NULL,
  	\`date\` text NOT NULL,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_stories_order_idx\` ON \`our_story_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_stories_parent_id_idx\` ON \`our_story_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_stories_journal_idx\` ON \`our_story_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_stories_image_idx\` ON \`our_story_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_stories_image_mobile_idx\` ON \`our_story_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_order_idx\` ON \`our_story_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_parent_id_idx\` ON \`our_story_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_path_idx\` ON \`our_story_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_journal_listing_cta_cta_form_idx\` ON \`our_story_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`journal_id\` integer,
  	\`image_id\` integer,
  	\`image_mobile_id\` integer,
  	\`title\` text,
  	\`description\` text,
  	\`category\` text,
  	\`date\` text,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_stories_order_idx\` ON \`pages_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_stories_parent_id_idx\` ON \`pages_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_stories_journal_idx\` ON \`pages_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_stories_image_idx\` ON \`pages_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_stories_image_mobile_idx\` ON \`pages_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_order_idx\` ON \`pages_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_parent_id_idx\` ON \`pages_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_path_idx\` ON \`pages_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_journal_listing_cta_cta_form_idx\` ON \`pages_blocks_journal_listing\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_journal_listing_stories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`journal_id\` integer,
  	\`image_id\` integer,
  	\`image_mobile_id\` integer,
  	\`title\` text,
  	\`description\` text,
  	\`category\` text,
  	\`date\` text,
  	\`new_tab\` integer DEFAULT false,
  	\`_uuid\` text,
  	FOREIGN KEY (\`journal_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_journal_listing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_stories_order_idx\` ON \`_pages_v_blocks_journal_listing_stories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_stories_parent_id_idx\` ON \`_pages_v_blocks_journal_listing_stories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_stories_journal_idx\` ON \`_pages_v_blocks_journal_listing_stories\` (\`journal_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_stories_image_idx\` ON \`_pages_v_blocks_journal_listing_stories\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_stories_image_mobile_idx\` ON \`_pages_v_blocks_journal_listing_stories\` (\`image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_journal_listing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`show_cta\` integer DEFAULT true,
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
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_order_idx\` ON \`_pages_v_blocks_journal_listing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_parent_id_idx\` ON \`_pages_v_blocks_journal_listing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_path_idx\` ON \`_pages_v_blocks_journal_listing\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_journal_listing_cta_cta_form_idx\` ON \`_pages_v_blocks_journal_listing\` (\`cta_form_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`stays_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`stays_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_journal_listing\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_journal_listing_stories\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_journal_listing\`;`)
}
