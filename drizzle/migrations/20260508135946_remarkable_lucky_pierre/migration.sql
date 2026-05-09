CREATE TABLE [posts] (
	[id] int IDENTITY(1, 1),
	[name] varchar(255) NOT NULL,
	[body] varchar(255) NOT NULL,
	[created_at] datetime NOT NULL CONSTRAINT [posts_created_at_default] DEFAULT (GETDATE()),
	CONSTRAINT [posts_pkey] PRIMARY KEY([id])
);
