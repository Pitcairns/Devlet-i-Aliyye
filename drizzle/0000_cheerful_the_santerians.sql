CREATE TABLE `visitors` (
	`uid` text PRIMARY KEY NOT NULL,
	`nickname` text NOT NULL,
	`progress` text NOT NULL,
	`ranking` integer DEFAULT 0 NOT NULL,
	`points` integer DEFAULT 0 NOT NULL,
	`modified` integer NOT NULL
);
