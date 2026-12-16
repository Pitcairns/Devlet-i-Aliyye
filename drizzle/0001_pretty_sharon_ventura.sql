CREATE TABLE `matches` (
	`code` text PRIMARY KEY NOT NULL,
	`host` text NOT NULL,
	`guest` text,
	`rounds` text NOT NULL,
	`first` integer DEFAULT -1 NOT NULL,
	`second` integer DEFAULT -1 NOT NULL,
	`expires` integer NOT NULL
);
