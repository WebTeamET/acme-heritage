import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`stays_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`dining_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`events_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`journal_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_section_intro\` ADD \`booking_url\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_section_intro\` ADD \`booking_url\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`stays_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`dining_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`wellness_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`experiences_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`events_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`journeys_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`offers_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`journal_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`our_story_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_section_intro\` DROP COLUMN \`booking_url\`;`)
}
