import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_style\` text DEFAULT 'text';`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_variant\` text DEFAULT 'filled';`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_enable_mobile_styling\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_mobile_style\` text;`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_mobile_variant\` text;`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_label\` text;`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_action_type\` text DEFAULT 'link';`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_link_type\` text DEFAULT 'url';`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_url\` text;`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_form_id\` integer REFERENCES enquiries(id);`)
  await db.run(sql`ALTER TABLE \`site_header\` ADD \`secondary_cta_new_tab\` integer DEFAULT false;`)
  await db.run(sql`CREATE INDEX \`site_header_secondary_cta_secondary_cta_form_idx\` ON \`site_header\` (\`secondary_cta_form_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_header\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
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
  	\`image_id\` integer,
  	\`tagline\` text,
  	\`contact_link_style\` text DEFAULT 'text',
  	\`contact_link_variant\` text DEFAULT 'filled',
  	\`contact_link_enable_mobile_styling\` integer DEFAULT false,
  	\`contact_link_mobile_style\` text,
  	\`contact_link_mobile_variant\` text,
  	\`contact_link_label\` text NOT NULL,
  	\`contact_link_action_type\` text DEFAULT 'link',
  	\`contact_link_link_type\` text DEFAULT 'url',
  	\`contact_link_url\` text,
  	\`contact_link_form_id\` integer,
  	\`contact_link_new_tab\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`cta_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`contact_link_form_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_header\`("id", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "image_id", "tagline", "contact_link_style", "contact_link_variant", "contact_link_enable_mobile_styling", "contact_link_mobile_style", "contact_link_mobile_variant", "contact_link_label", "contact_link_action_type", "contact_link_link_type", "contact_link_url", "contact_link_form_id", "contact_link_new_tab", "updated_at", "created_at") SELECT "id", "cta_style", "cta_variant", "cta_enable_mobile_styling", "cta_mobile_style", "cta_mobile_variant", "cta_label", "cta_action_type", "cta_link_type", "cta_url", "cta_form_id", "cta_new_tab", "image_id", "tagline", "contact_link_style", "contact_link_variant", "contact_link_enable_mobile_styling", "contact_link_mobile_style", "contact_link_mobile_variant", "contact_link_label", "contact_link_action_type", "contact_link_link_type", "contact_link_url", "contact_link_form_id", "contact_link_new_tab", "updated_at", "created_at" FROM \`site_header\`;`)
  await db.run(sql`DROP TABLE \`site_header\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_header\` RENAME TO \`site_header\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_header_cta_cta_form_idx\` ON \`site_header\` (\`cta_form_id\`);`)
  await db.run(sql`CREATE INDEX \`site_header_image_idx\` ON \`site_header\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`site_header_contact_link_contact_link_form_idx\` ON \`site_header\` (\`contact_link_form_id\`);`)
}
