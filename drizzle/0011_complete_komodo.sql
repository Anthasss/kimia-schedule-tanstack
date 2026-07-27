ALTER TABLE "schedule_slots" ADD CONSTRAINT "slots_room_fk" FOREIGN KEY ("room_id") REFERENCES "public"."rooms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "room_name";--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "has_conflict";--> statement-breakpoint
ALTER TABLE "schedule_slots" DROP COLUMN "conflict_reason";--> statement-breakpoint
ALTER TABLE "sks_settings" DROP COLUMN "auto_conflict_detection";