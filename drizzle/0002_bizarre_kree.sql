CREATE TYPE "public"."subscription_status" AS ENUM('inactive', 'active', 'cancelled', 'expired', 'past_due');--> statement-breakpoint
CREATE TYPE "public"."template" AS ENUM('React', 'Vue', 'Angular', 'Express', 'Hono', 'NextJs');--> statement-breakpoint
CREATE TABLE "playground" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"template" "template" NOT NULL,
	"userId" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user" ALTER COLUMN "subscription_status" SET DEFAULT 'inactive'::"public"."subscription_status";--> statement-breakpoint
ALTER TABLE "user" ALTER COLUMN "subscription_status" SET DATA TYPE "public"."subscription_status" USING "subscription_status"::"public"."subscription_status";--> statement-breakpoint
ALTER TABLE "playground" ADD CONSTRAINT "playground_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;