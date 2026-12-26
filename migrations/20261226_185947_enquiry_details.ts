import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_enquiries_email_status" AS ENUM('sent', 'failed', 'not-set-up');
  ALTER TABLE "enquiries_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "enquiries" ADD COLUMN "role" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "timeline" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "budget" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "tender_reference" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "machine" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "serial_number" varchar;
  ALTER TABLE "enquiries" ADD COLUMN "email_status" "enum_enquiries_email_status";
  -- Added by hand: counts enquiries per year for reference numbers (lib/enquiry/reference.ts).
  CREATE TABLE "enquiry_counters" (
  	"year" integer PRIMARY KEY NOT NULL,
  	"last_number" integer NOT NULL
  );`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "enquiry_counters";
  ALTER TABLE "enquiries_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "enquiries" DROP COLUMN "role";
  ALTER TABLE "enquiries" DROP COLUMN "timeline";
  ALTER TABLE "enquiries" DROP COLUMN "budget";
  ALTER TABLE "enquiries" DROP COLUMN "tender_reference";
  ALTER TABLE "enquiries" DROP COLUMN "machine";
  ALTER TABLE "enquiries" DROP COLUMN "serial_number";
  ALTER TABLE "enquiries" DROP COLUMN "email_status";
  DROP TYPE "public"."enum_enquiries_email_status";`)
}
