CREATE INDEX `activities_lead_created_idx` ON `activities` (`lead_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `consent_customer_created_idx` ON `consent_records` (`customer_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `enquiries_customer_idx` ON `enquiries` (`customer_id`);--> statement-breakpoint
CREATE INDEX `enquiries_assigned_status_idx` ON `enquiries` (`assigned_to`,`status`);--> statement-breakpoint
CREATE INDEX `enquiries_created_idx` ON `enquiries` (`created_at`);--> statement-breakpoint
CREATE INDEX `events_created_type_idx` ON `events` (`created_at`,`event`);--> statement-breakpoint
CREATE INDEX `followups_staff_due_idx` ON `followups` (`assigned_to`,`status`,`due_at`);--> statement-breakpoint
CREATE INDEX `inventory_publication_idx` ON `inventory` (`workflow_status`,`status`,`published_at`);--> statement-breakpoint
CREATE INDEX `notifications_recipient_created_idx` ON `notifications` (`recipient`,`created_at`);--> statement-breakpoint
CREATE INDEX `visits_staff_start_idx` ON `site_visits` (`assigned_to`,`start_at`);