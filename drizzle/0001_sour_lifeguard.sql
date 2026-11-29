CREATE TABLE `activities` (
	`id` text PRIMARY KEY NOT NULL,
	`lead_id` text NOT NULL,
	`type` text NOT NULL,
	`note` text NOT NULL,
	`actor` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `audit_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`actor` text NOT NULL,
	`action` text NOT NULL,
	`entity_id` text NOT NULL,
	`detail` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `backups` (
	`id` text PRIMARY KEY NOT NULL,
	`object_key` text NOT NULL,
	`created_at` text NOT NULL,
	`created_by` text NOT NULL,
	`size` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `consent_records` (
	`id` text PRIMARY KEY NOT NULL,
	`customer_id` text NOT NULL,
	`lead_id` text,
	`purpose` text NOT NULL,
	`granted` integer NOT NULL,
	`wording` text NOT NULL,
	`source` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `customers` (
	`id` text PRIMARY KEY NOT NULL,
	`phone` text NOT NULL,
	`whatsapp` text DEFAULT '' NOT NULL,
	`name` text NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`opted_out` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `customers_phone_unique` ON `customers` (`phone`);--> statement-breakpoint
CREATE TABLE `followups` (
	`id` text PRIMARY KEY NOT NULL,
	`lead_id` text NOT NULL,
	`assigned_to` text NOT NULL,
	`due_at` text NOT NULL,
	`status` text DEFAULT 'Pending' NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`recipient` text NOT NULL,
	`title` text NOT NULL,
	`entity_id` text NOT NULL,
	`read_at` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `property_counters` (
	`key` text PRIMARY KEY NOT NULL,
	`value` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `qr_records` (
	`id` text PRIMARY KEY NOT NULL,
	`entity_id` text NOT NULL,
	`path` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `qr_records_entity_id_unique` ON `qr_records` (`entity_id`);--> statement-breakpoint
CREATE TABLE `staff` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`active` integer DEFAULT 1 NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `staff_email_unique` ON `staff` (`email`);--> statement-breakpoint
CREATE TABLE `visit_slots` (
	`key` text PRIMARY KEY NOT NULL,
	`visit_id` text NOT NULL,
	`staff_id` text NOT NULL,
	`start_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `site_visits` (
	`id` text PRIMARY KEY NOT NULL,
	`request_id` text NOT NULL,
	`customer_id` text NOT NULL,
	`lead_id` text,
	`property_id` text NOT NULL,
	`start_at` text NOT NULL,
	`end_at` text NOT NULL,
	`assigned_to` text,
	`status` text DEFAULT 'Requested' NOT NULL,
	`message` text DEFAULT '' NOT NULL,
	`feedback` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `site_visits_request_id_unique` ON `site_visits` (`request_id`);--> statement-breakpoint
ALTER TABLE `enquiries` ADD `customer_id` text;--> statement-breakpoint
ALTER TABLE `enquiries` ADD `assigned_to` text;--> statement-breakpoint
ALTER TABLE `enquiries` ADD `last_contact_at` text;--> statement-breakpoint
ALTER TABLE `enquiries` ADD `next_followup_at` text;--> statement-breakpoint
ALTER TABLE `inventory` ADD `workflow_status` text DEFAULT 'Legacy' NOT NULL;--> statement-breakpoint
ALTER TABLE `inventory` ADD `featured` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `inventory` ADD `approved_by` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inventory` ADD `approved_at` text;--> statement-breakpoint
ALTER TABLE `inventory` ADD `published_at` text;--> statement-breakpoint
ALTER TABLE `inventory` ADD `created_at` text;--> statement-breakpoint
ALTER TABLE `inventory` ADD `private_data` text DEFAULT '{}' NOT NULL;--> statement-breakpoint
ALTER TABLE `inventory` ADD `revision` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE INDEX enquiries_phone_created ON enquiries(phone,created_at);
--> statement-breakpoint
CREATE INDEX enquiries_customer ON enquiries(customer_id);
--> statement-breakpoint
CREATE INDEX enquiries_assignment ON enquiries(assigned_to,status);
--> statement-breakpoint
CREATE INDEX followups_assignment_due ON followups(assigned_to,status,due_at);
--> statement-breakpoint
CREATE INDEX site_visits_staff_time ON site_visits(assigned_to,start_at);
--> statement-breakpoint
CREATE INDEX events_created ON events(created_at,event);
--> statement-breakpoint
CREATE UNIQUE INDEX visit_staff_slot ON visit_slots(staff_id,start_at);
