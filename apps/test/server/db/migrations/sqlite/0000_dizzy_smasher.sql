CREATE TABLE `hotel` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`address` text NOT NULL,
	`city` text NOT NULL,
	`zip_code` text NOT NULL,
	`country_code` text NOT NULL,
	`provider_id` text NOT NULL,
	`provider` text NOT NULL,
	`lat` text NOT NULL,
	`lng` text NOT NULL,
	`star` integer NOT NULL,
	`score` integer NOT NULL,
	`type` text NOT NULL,
	`timezone` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updateddAt` integer NOT NULL
);
