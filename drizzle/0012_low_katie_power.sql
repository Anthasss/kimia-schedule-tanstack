CREATE TABLE "course_classes" (
	"id" text PRIMARY KEY NOT NULL,
	"course_id" text NOT NULL,
	"label" text NOT NULL,
	"assigned_lecturer_names" jsonb DEFAULT '[]'::jsonb NOT NULL
);
--> statement-breakpoint
ALTER TABLE "courses" DROP CONSTRAINT "courses_lecturer_fk";
--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD COLUMN "class_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD COLUMN "class_label" text NOT NULL;--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD COLUMN "course_code" text NOT NULL;--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD COLUMN "course_title" text NOT NULL;--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD COLUMN "sks" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "course_classes" ADD CONSTRAINT "course_classes_course_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "schedule_slots" ADD CONSTRAINT "slots_class_fk" FOREIGN KEY ("class_id") REFERENCES "public"."course_classes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "courses" DROP COLUMN "assigned_lecturer_name";