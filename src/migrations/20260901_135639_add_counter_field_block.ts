import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`forms_blocks_counter\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`label\` text NOT NULL,
  	\`sub_label\` text,
  	\`min\` numeric DEFAULT 0,
  	\`max\` numeric DEFAULT 99,
  	\`default_value\` numeric DEFAULT 0,
  	\`width\` text DEFAULT '100',
  	\`required\` integer DEFAULT false,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`forms\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`forms_blocks_counter_order_idx\` ON \`forms_blocks_counter\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`forms_blocks_counter_parent_id_idx\` ON \`forms_blocks_counter\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`forms_blocks_counter_path_idx\` ON \`forms_blocks_counter\` (\`_path\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`forms_blocks_counter\`;`)
}
