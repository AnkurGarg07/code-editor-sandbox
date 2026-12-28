CREATE TABLE "star_mark" (
	"userId" text NOT NULL,
	"playgroundId" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "star_mark_userId_playgroundId_pk" PRIMARY KEY("userId","playgroundId")
);
--> statement-breakpoint
ALTER TABLE "star_mark" ADD CONSTRAINT "star_mark_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "star_mark" ADD CONSTRAINT "star_mark_playgroundId_playground_id_fk" FOREIGN KEY ("playgroundId") REFERENCES "public"."playground"("id") ON DELETE cascade ON UPDATE no action;