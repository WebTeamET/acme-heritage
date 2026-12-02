import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_stays_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_stays_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`stays_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`stays_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_stays_blocks_dining_experience\` RENAME TO \`stays_blocks_dining_experience\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_order_idx\` ON \`stays_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_parent_id_idx\` ON \`stays_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_path_idx\` ON \`stays_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_base_image_idx\` ON \`stays_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_base_image_mobile_idx\` ON \`stays_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_overlay_image_idx\` ON \`stays_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_overlay_image_mobile_idx\` ON \`stays_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_dining_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_dining_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`dining_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_dining_blocks_dining_experience\` RENAME TO \`dining_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_order_idx\` ON \`dining_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_parent_id_idx\` ON \`dining_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_path_idx\` ON \`dining_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_base_image_idx\` ON \`dining_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_base_image_mobile_idx\` ON \`dining_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_overlay_image_idx\` ON \`dining_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_overlay_image_mobile_idx\` ON \`dining_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_wellness_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_wellness_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_wellness_blocks_dining_experience\` RENAME TO \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_order_idx\` ON \`wellness_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_parent_id_idx\` ON \`wellness_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_path_idx\` ON \`wellness_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_base_image_idx\` ON \`wellness_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_base_image_mobile_idx\` ON \`wellness_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_overlay_image_idx\` ON \`wellness_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_overlay_image_mobile_idx\` ON \`wellness_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_experiences_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_experiences_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_experiences_blocks_dining_experience\` RENAME TO \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_order_idx\` ON \`experiences_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_parent_id_idx\` ON \`experiences_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_path_idx\` ON \`experiences_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_base_image_idx\` ON \`experiences_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_base_image_mobile_idx\` ON \`experiences_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_overlay_image_idx\` ON \`experiences_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_overlay_image_mobil_idx\` ON \`experiences_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_events_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_events_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`events_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_events_blocks_dining_experience\` RENAME TO \`events_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_order_idx\` ON \`events_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_parent_id_idx\` ON \`events_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_path_idx\` ON \`events_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_base_image_idx\` ON \`events_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_base_image_mobile_idx\` ON \`events_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_overlay_image_idx\` ON \`events_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_overlay_image_mobile_idx\` ON \`events_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journeys_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journeys_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_journeys_blocks_dining_experience\` RENAME TO \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_order_idx\` ON \`journeys_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_parent_id_idx\` ON \`journeys_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_path_idx\` ON \`journeys_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_base_image_idx\` ON \`journeys_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_base_image_mobile_idx\` ON \`journeys_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_overlay_image_idx\` ON \`journeys_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_overlay_image_mobile_idx\` ON \`journeys_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_offers_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_offers_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`offers_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_offers_blocks_dining_experience\` RENAME TO \`offers_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_order_idx\` ON \`offers_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_parent_id_idx\` ON \`offers_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_path_idx\` ON \`offers_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_base_image_idx\` ON \`offers_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_base_image_mobile_idx\` ON \`offers_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_overlay_image_idx\` ON \`offers_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_overlay_image_mobile_idx\` ON \`offers_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journal_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journal_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journal_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_journal_blocks_dining_experience\` RENAME TO \`journal_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_order_idx\` ON \`journal_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_parent_id_idx\` ON \`journal_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_path_idx\` ON \`journal_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_base_image_idx\` ON \`journal_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_base_image_mobile_idx\` ON \`journal_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_overlay_image_idx\` ON \`journal_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_overlay_image_mobile_idx\` ON \`journal_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_our_story_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text,
  	\`cta_link_type\` text DEFAULT 'url',
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_our_story_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_our_story_blocks_dining_experience\` RENAME TO \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_order_idx\` ON \`our_story_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_parent_id_idx\` ON \`our_story_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_path_idx\` ON \`our_story_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_base_image_idx\` ON \`our_story_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_base_image_mobile_idx\` ON \`our_story_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_overlay_image_idx\` ON \`our_story_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_overlay_image_mobile_idx\` ON \`our_story_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_stays_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stays\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_stays_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`stays_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`stays_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_stays_blocks_dining_experience\` RENAME TO \`stays_blocks_dining_experience\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_order_idx\` ON \`stays_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_parent_id_idx\` ON \`stays_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_path_idx\` ON \`stays_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_base_image_idx\` ON \`stays_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_base_image_mobile_idx\` ON \`stays_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_overlay_image_idx\` ON \`stays_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`stays_blocks_dining_experience_overlay_image_mobile_idx\` ON \`stays_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_dining_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`dining\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_dining_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`dining_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`dining_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_dining_blocks_dining_experience\` RENAME TO \`dining_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_order_idx\` ON \`dining_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_parent_id_idx\` ON \`dining_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_path_idx\` ON \`dining_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_base_image_idx\` ON \`dining_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_base_image_mobile_idx\` ON \`dining_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_overlay_image_idx\` ON \`dining_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`dining_blocks_dining_experience_overlay_image_mobile_idx\` ON \`dining_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_wellness_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`wellness\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_wellness_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_wellness_blocks_dining_experience\` RENAME TO \`wellness_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_order_idx\` ON \`wellness_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_parent_id_idx\` ON \`wellness_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_path_idx\` ON \`wellness_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_base_image_idx\` ON \`wellness_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_base_image_mobile_idx\` ON \`wellness_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_overlay_image_idx\` ON \`wellness_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`wellness_blocks_dining_experience_overlay_image_mobile_idx\` ON \`wellness_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_experiences_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`experiences\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_experiences_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_experiences_blocks_dining_experience\` RENAME TO \`experiences_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_order_idx\` ON \`experiences_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_parent_id_idx\` ON \`experiences_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_path_idx\` ON \`experiences_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_base_image_idx\` ON \`experiences_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_base_image_mobile_idx\` ON \`experiences_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_overlay_image_idx\` ON \`experiences_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`experiences_blocks_dining_experience_overlay_image_mobil_idx\` ON \`experiences_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_events_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_events_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`events_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`events_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_events_blocks_dining_experience\` RENAME TO \`events_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_order_idx\` ON \`events_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_parent_id_idx\` ON \`events_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_path_idx\` ON \`events_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_base_image_idx\` ON \`events_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_base_image_mobile_idx\` ON \`events_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_overlay_image_idx\` ON \`events_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`events_blocks_dining_experience_overlay_image_mobile_idx\` ON \`events_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journeys_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journeys\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journeys_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_journeys_blocks_dining_experience\` RENAME TO \`journeys_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_order_idx\` ON \`journeys_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_parent_id_idx\` ON \`journeys_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_path_idx\` ON \`journeys_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_base_image_idx\` ON \`journeys_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_base_image_mobile_idx\` ON \`journeys_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_overlay_image_idx\` ON \`journeys_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journeys_blocks_dining_experience_overlay_image_mobile_idx\` ON \`journeys_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_offers_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`offers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_offers_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`offers_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`offers_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_offers_blocks_dining_experience\` RENAME TO \`offers_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_order_idx\` ON \`offers_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_parent_id_idx\` ON \`offers_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_path_idx\` ON \`offers_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_base_image_idx\` ON \`offers_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_base_image_mobile_idx\` ON \`offers_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_overlay_image_idx\` ON \`offers_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`offers_blocks_dining_experience_overlay_image_mobile_idx\` ON \`offers_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_journal_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`journal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_journal_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`journal_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`journal_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_journal_blocks_dining_experience\` RENAME TO \`journal_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_order_idx\` ON \`journal_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_parent_id_idx\` ON \`journal_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_path_idx\` ON \`journal_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_base_image_idx\` ON \`journal_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_base_image_mobile_idx\` ON \`journal_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_overlay_image_idx\` ON \`journal_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`journal_blocks_dining_experience_overlay_image_mobile_idx\` ON \`journal_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_our_story_blocks_dining_experience\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`base_image_id\` integer NOT NULL,
  	\`base_image_mobile_id\` integer,
  	\`overlay_image_id\` integer NOT NULL,
  	\`overlay_image_mobile_id\` integer,
  	\`heading\` text NOT NULL,
  	\`description\` text,
  	\`cta_label\` text NOT NULL,
  	\`cta_link_type\` text DEFAULT 'url' NOT NULL,
  	\`cta_url\` text,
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
  	FOREIGN KEY (\`base_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`base_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`overlay_image_mobile_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_story\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_our_story_blocks_dining_experience\`("_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name") SELECT "_order", "_parent_id", "_path", "id", "base_image_id", "base_image_mobile_id", "overlay_image_id", "overlay_image_mobile_id", "heading", "description", "cta_label", "cta_link_type", "cta_url", "cta_new_tab", "custom_id", "custom_class", "desktop_styling_desktop_padding_top", "desktop_styling_desktop_padding_bottom", "desktop_styling_desktop_margin_top", "desktop_styling_desktop_margin_bottom", "mobile_styling_mobile_padding_top", "mobile_styling_mobile_padding_bottom", "mobile_styling_mobile_margin_top", "mobile_styling_mobile_margin_bottom", "block_name" FROM \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`DROP TABLE \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`ALTER TABLE \`__new_our_story_blocks_dining_experience\` RENAME TO \`our_story_blocks_dining_experience\`;`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_order_idx\` ON \`our_story_blocks_dining_experience\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_parent_id_idx\` ON \`our_story_blocks_dining_experience\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_path_idx\` ON \`our_story_blocks_dining_experience\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_base_image_idx\` ON \`our_story_blocks_dining_experience\` (\`base_image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_base_image_mobile_idx\` ON \`our_story_blocks_dining_experience\` (\`base_image_mobile_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_overlay_image_idx\` ON \`our_story_blocks_dining_experience\` (\`overlay_image_id\`);`)
  await db.run(sql`CREATE INDEX \`our_story_blocks_dining_experience_overlay_image_mobile_idx\` ON \`our_story_blocks_dining_experience\` (\`overlay_image_mobile_id\`);`)
}
