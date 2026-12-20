select SYSTEM_USER
select 'Hello World'
select N'Hello World'
select 'धनश्री'
select N'धनश्री'
select @@VERSION AS SQLServerversion,
DB_NAME() AS Currentdb,
SYSTEM_USER AS Loginname

CREATE DATABASE TodoAppDB
CREATE TABLE Users(
 UserID int IDENTITY(1,1) CONSTRAINT
 PK_Users PRIMARY KEY,FullName nvarchar(100) NOT NULL,
 Email nvarchar(150) NOT NULL,
 CreatedAt datetime2
 CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
 CONSTRAINT UQ_Users_Email UNIQUE(Email));

CREATE TABLE dbo.Categories(
 CategoryID int IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
 CategoryName nvarchar (50) NOT NULL,
 CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName)
 );

 CREATE TABLE dbo.Tasks(
 TaskID int IDENTITY(1,1) CONSTRAINT PK_TASKS PRIMARY KEY,
 Title nvarchar (150) NOT NULL,
 Description nvarchar (500) NULL,
 UserID int NOT NULL,
 CategoryID int NULL,
 status nvarchar(20)
 CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',
 DueDate date NULL,
 CREATEDAt datetime2
 CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),
 CONSTRAINT FK_Tasks_Users
 FOREIGN KEY(UserID) REFERENCES dbo.Users(UserID),
 CONSTRAINT FK_Tasks_Categories
 FOREIGN KEY(CategoryID) REFERENCES dbo.Categories(CategoryID),
 CONSTRAINT CK_Tasks_Status
 CHECK (Status IN (N'Pending', N'In Progress', N'Completed'))
 );

 INSERT INTO Users(FullName,Email)
 VALUES(N'Dhanasri Kanisetti',N'dhana@gmail.com'),
 (N'rasri Kanisetti',N'ana@gmail.com'),
(N'Suniti Rathi',N'suni@gmail.com')

INSERT INTO Categories( CategoryName)
VALUES (N'Personal'),
(N'WORK'),
(N'Learning'),
(N'Shopping')

INSERT INTO Tasks(Title,Description,UserID,CategoryID)
VALUES('read a book',N'get book from library',1,1),
('pay a bill',N'electricity',2,1),
('vehicle services',N'book appoitment',3,1),

('send email',N'apply for leave',1,2),
('farewell',N'colleague farewell',1,2),
('team lunch',N'office team lunch',1,2),

('learn js',N'learning js',3,3),
('learn html',N'learning html ',2,3),
('learn css',N'learn boostrap5',1,3),

('headphones',N'buy a new headphone',3,4),
('grocery',N'order groceryt ',2,4),
('googles',N'buy blue ray glasss',1,4)

select* FROM Tasks
WHERE Title='read a book'

SELECT * FROM Users
WHERE FullName='dhanasri kanisetti'




UPDATE TASKS SET DueDate='2026-12-21'

UPDATE TASKS SET DueDate='2026-12-25'
WHERE Description='electricity'

UPDATE TASKS SET DueDate='2026-12-17'
WHERE CategoryID=1
SELECT * FROM Tasks

SELECT * FROM Users
ORDER BY FullName DESC

SELECT COUNT(*) FROM Tasks
SELECT TaskID FROM Tasks

UPDATE Tasks
SET status='In Progress'
WHERE CategoryID=2


SELECT COUNT(*) FROM Tasks
WHERE status='In Progress'

SELECT CategoryID,COUNT(*) AS TOTAL_TASKS
FROM Tasks
GROUP BY CategoryID

SELECT TaskID,Title,u.UserID,u.Email,t.Description,u.FullName
FROM Tasks t
INNER JOIN Users u
ON t.UserID=u.UserID
LEFT JOIN Categories C ON t.CategoryID=C.CategoryID
