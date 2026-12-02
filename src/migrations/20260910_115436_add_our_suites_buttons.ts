import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`stays_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stays_blocks_our_suites_suites_btn_order_idx\` ON \`stays_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_our_suites_suites_btn_parent_id_idx\` ON \`stays_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_our_suites_suites_btn_form_idx\` ON \`stays_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`dining_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`dining_blocks_our_suites_suites_btn_order_idx\` ON \`dining_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_our_suites_suites_btn_parent_id_idx\` ON \`dining_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_our_suites_suites_btn_form_idx\` ON \`dining_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`wellness_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`wellness_blocks_our_suites_suites_btn_order_idx\` ON \`wellness_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_our_suites_suites_btn_parent_id_idx\` ON \`wellness_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_our_suites_suites_btn_form_idx\` ON \`wellness_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`experiences_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`experiences_blocks_our_suites_suites_btn_order_idx\` ON \`experiences_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_our_suites_suites_btn_parent_id_idx\` ON \`experiences_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_our_suites_suites_btn_form_idx\` ON \`experiences_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`events_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_blocks_our_suites_suites_btn_order_idx\` ON \`events_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_our_suites_suites_btn_parent_id_idx\` ON \`events_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_our_suites_suites_btn_form_idx\` ON \`events_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`journeys_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journeys_blocks_our_suites_suites_btn_order_idx\` ON \`journeys_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_our_suites_suites_btn_parent_id_idx\` ON \`journeys_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_our_suites_suites_btn_form_idx\` ON \`journeys_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`offers_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`offers_blocks_our_suites_suites_btn_order_idx\` ON \`offers_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_our_suites_suites_btn_parent_id_idx\` ON \`offers_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_our_suites_suites_btn_form_idx\` ON \`offers_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`journal_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`journal_blocks_our_suites_suites_btn_order_idx\` ON \`journal_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_our_suites_suites_btn_parent_id_idx\` ON \`journal_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_our_suites_suites_btn_form_idx\` ON \`journal_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`our_story_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text NOT NULL,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`our_story_blocks_our_suites_suites_btn_order_idx\` ON \`our_story_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_our_suites_suites_btn_parent_id_idx\` ON \`our_story_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_our_suites_suites_btn_form_idx\` ON \`our_story_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_our_suites_suites_btn\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_our_suites_suites_btn_order_idx\` ON \`pages_blocks_our_suites_suites_btn\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_our_suites_suites_btn_parent_id_idx\` ON \`pages_blocks_our_suites_suites_btn\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_our_suites_suites_btn_form_idx\` ON \`pages_blocks_our_suites_suites_btn\` (\`form_id\`);`)
  await db.run(sql`CREATE TABLE \`__pages_v_blocks_our_suites_suites_btn_v\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`style\` text DEFAULT 'text',
  	\`variant\` text DEFAULT 'filled',
  	\`enable_mobile_styling\` integer DEFAULT false,
  	\`mobile_style\` text,
  	\`mobile_variant\` text,
  	\`label\` text,
  	\`action_type\` text DEFAULT 'link',
  	\`link_type\` text DEFAULT 'url',
  	\`url\` text,
  	\`form_id\` integer,
  	\`new_tab\` integer DEFAULT false,
  	\`_uuid\` text,
  	FOREIGN KEY (\`form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_our_suites_suites\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`__pages_v_blocks_our_suites_suites_btn_v_order_idx\` ON \`__pages_v_blocks_our_suites_suites_btn_v\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`__pages_v_blocks_our_suites_suites_btn_v_parent_id_idx\` ON \`__pages_v_blocks_our_suites_suites_btn_v\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`__pages_v_blocks_our_suites_suites_btn_v_form_idx\` ON \`__pages_v_blocks_our_suites_suites_btn_v\` (\`form_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`stays_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_our_suites_suites_btn\`;`)
  await db.run(sql`DROP TABLE \`__pages_v_blocks_our_suites_suites_btn_v\`;`)
}
