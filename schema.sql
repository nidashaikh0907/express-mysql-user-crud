CREATE TABLE Department (
dept_id INT PRIMARY KEY,
dept_name VARCHAR(50) NOT NULL UNIQUE,
location VARCHAR(50)
);
CREATE TABLE Student (
student_id INT PRIMARY KEY,
first_name VARCHAR(50) NOT NULL,
last_name VARCHAR(50) NOT NULL,
email VARCHAR(100) UNIQUE,
gender CHAR(1) CHECK (gender IN ('M','F')),
dept_id INT,
FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);
INSERT INTO Department VALUES
(101,'Computer','Block A'),
(102,'Electronics','Block B');

INSERT INTO Student VALUES
(1,'Rahul','Sharma','rahul@gmail.com','M',101),
(2,'Anita','Verma','anita@gmail.com','F',102);
ALTER TABLE Student
ADD phone VARCHAR(15);

RENAME TABLE Student TO Student_Record;

SELECT*FROM Department;
SELECT*FROM Student_Record;
