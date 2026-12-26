import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "solutions_contents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "_solutions_v_version_contents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "company_licences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"number" varchar NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"file_id" integer
  );
  
  CREATE TABLE "company_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"photo_id" integer
  );
  
  CREATE TABLE "company_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"county" varchar,
  	"supplied" varchar,
  	"permission" boolean DEFAULT false NOT NULL
  );
  
  CREATE TABLE "company" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "settings" ALTER COLUMN "address" SET DEFAULT 'Githinji Investments Building, Ground Floor, Chambers Road, Ngara, Nairobi';
  ALTER TABLE "solutions" ADD COLUMN "suits" varchar;
  ALTER TABLE "solutions" ADD COLUMN "included" varchar;
  ALTER TABLE "_solutions_v" ADD COLUMN "version_suits" varchar;
  ALTER TABLE "_solutions_v" ADD COLUMN "version_included" varchar;
  ALTER TABLE "solutions_contents" ADD CONSTRAINT "solutions_contents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_version_contents" ADD CONSTRAINT "_solutions_v_version_contents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_licences" ADD CONSTRAINT "company_licences_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_licences" ADD CONSTRAINT "company_licences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_team" ADD CONSTRAINT "company_team_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_team" ADD CONSTRAINT "company_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_clients" ADD CONSTRAINT "company_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "solutions_contents_order_idx" ON "solutions_contents" USING btree ("_order");
  CREATE INDEX "solutions_contents_parent_id_idx" ON "solutions_contents" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_version_contents_order_idx" ON "_solutions_v_version_contents" USING btree ("_order");
  CREATE INDEX "_solutions_v_version_contents_parent_id_idx" ON "_solutions_v_version_contents" USING btree ("_parent_id");
  CREATE INDEX "company_licences_order_idx" ON "company_licences" USING btree ("_order");
  CREATE INDEX "company_licences_parent_id_idx" ON "company_licences" USING btree ("_parent_id");
  CREATE INDEX "company_licences_file_idx" ON "company_licences" USING btree ("file_id");
  CREATE INDEX "company_team_order_idx" ON "company_team" USING btree ("_order");
  CREATE INDEX "company_team_parent_id_idx" ON "company_team" USING btree ("_parent_id");
  CREATE INDEX "company_team_photo_idx" ON "company_team" USING btree ("photo_id");
  CREATE INDEX "company_clients_order_idx" ON "company_clients" USING btree ("_order");
  CREATE INDEX "company_clients_parent_id_idx" ON "company_clients" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "solutions_contents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_solutions_v_version_contents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "company_licences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "company_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "company_clients" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "company" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "solutions_contents" CASCADE;
  DROP TABLE "_solutions_v_version_contents" CASCADE;
  DROP TABLE "company_licences" CASCADE;
  DROP TABLE "company_team" CASCADE;
  DROP TABLE "company_clients" CASCADE;
  DROP TABLE "company" CASCADE;
  ALTER TABLE "settings" ALTER COLUMN "address" SET DEFAULT 'Ngara, Nairobi';
  ALTER TABLE "solutions" DROP COLUMN "suits";
  ALTER TABLE "solutions" DROP COLUMN "included";
  ALTER TABLE "_solutions_v" DROP COLUMN "version_suits";
  ALTER TABLE "_solutions_v" DROP COLUMN "version_included";`)
}
