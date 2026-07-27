ALTER TABLE "schedule_slots" ADD CONSTRAINT "slots_course_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "course_code";--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "course_title";--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "sks";