CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`request_id` text NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`category` text NOT NULL,
	`service` text DEFAULT '' NOT NULL,
	`location` text DEFAULT '' NOT NULL,
	`budget` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'New' NOT NULL,
	`data` text NOT NULL,
	`crm_status` text DEFAULT 'pending' NOT NULL,
	`crm_error` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `enquiries_request_id_unique` ON `enquiries` (`request_id`);--> statement-breakpoint
CREATE TABLE `events` (
	`id` text PRIMARY KEY NOT NULL,
	`event` text NOT NULL,
	`path` text NOT NULL,
	`session` text NOT NULL,
	`source` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `inventory` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`kind` text NOT NULL,
	`title` text NOT NULL,
	`status` text DEFAULT 'Unavailable' NOT NULL,
	`transaction` text DEFAULT 'Buy' NOT NULL,
	`type` text DEFAULT 'Residential' NOT NULL,
	`location` text NOT NULL,
	`configuration` text DEFAULT '' NOT NULL,
	`price` integer DEFAULT 0 NOT NULL,
	`area` integer DEFAULT 0 NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`images` text DEFAULT '[]' NOT NULL,
	`details` text DEFAULT '{}' NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `inventory_slug_unique` ON `inventory` (`slug`);--> statement-breakpoint
CREATE TABLE `settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
