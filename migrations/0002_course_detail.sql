ALTER TABLE `categories` ADD `image` text;--> statement-breakpoint
ALTER TABLE `courses` ADD `detail` text;--> statement-breakpoint
CREATE INDEX `courses_instructor_idx` ON `courses` (`instructor_id`,`deleted_at`);--> statement-breakpoint
ALTER TABLE `instructors` ADD `work_image` text;--> statement-breakpoint
ALTER TABLE `lessons` ADD `image` text;--> statement-breakpoint
CREATE INDEX `lesson_progress_day_idx` ON `lesson_progress` (`enrollment_id`,`completed_at`);