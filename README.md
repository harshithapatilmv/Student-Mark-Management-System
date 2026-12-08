# MarkSpace Ultimate – Student Marks Management System

## 1. Project Overview

MarkSpace Ultimate is a full-stack Student Marks Management System developed using Java, Spring Boot, MySQL, HTML, CSS, JavaScript, and Bootstrap.

The application provides an interactive and user-friendly platform for managing student academic records, performing CRUD operations, generating academic reports, and visualizing student performance through an analytics dashboard.

The system integrates RESTful APIs with a responsive frontend and MySQL database to ensure efficient data management, persistent storage, input validation, and reliable academic record processing.

---

## 2. Project Objectives

- Develop a full-stack web application using Spring Boot.
- Implement RESTful APIs for student marks management.
- Perform Create, Read, Update, and Delete (CRUD) operations.
- Integrate MySQL for persistent database storage.
- Generate threshold-based, subject-wise, and top-scorer reports.
- Visualize student academic performance through an interactive dashboard.
- Implement proper input validation and exception handling.
- Maintain a clean GitHub repository with comprehensive documentation.

---

## 3. Key Features

### Student Marks Management

- Add new student marks records.
- View all student academic records.
- Search and filter student records.
- Update existing student details and marks.
- Delete student records.
- Maintain student USN, name, subject, marks, and examination date.

### Academic Report Generation

- Threshold-based marks report.
- Subject-wise performance report.
- Top scorers report.
- Individual student report card.
- Printable academic reports.
- CSV data export.

### Academic Analytics Dashboard

- Total academic records.
- Average marks.
- Highest marks.
- Pass percentage.
- Marks distribution chart.
- Subject-wise average chart.
- Grade distribution chart.
- Monthly performance chart.
- Top-five student leaderboard.
- Academic performance insights.

### User Interface

- Responsive and interactive dashboard.
- Light and dark modes.
- Sidebar navigation.
- Search and sorting functionality.
- Pagination.
- Subject and grade filters.
- Examination date range filters.
- Grade indicators.

### Input Validation

- Mandatory fields cannot be left empty.
- Student names must contain valid characters.
- Marks must be between 0 and 100.
- Examination dates cannot be in the future.
- Invalid requests return appropriate error responses.

---

## 4. Technologies Used

| Technology | Purpose |
|------------|---------|
| Java 17 | Backend programming |
| Spring Boot 3.4.5 | Application development |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| Spring Boot Validation | Input validation |
| MySQL 8 | Database management |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Interactive functionality |
| Bootstrap 5 | Responsive user interface |
| Maven | Dependency and build management |
| REST API | Frontend-backend communication |
| Git | Version control |
| GitHub | Source code hosting and documentation |
| Visual Studio Code | Development environment |
| MySQL Workbench | Database administration |

---

## 5. System Architecture

The application follows a layered architecture to ensure modularity,
maintainability, scalability, and separation of responsibilities.

```text
       Frontend User Interface
                 |
                 v
             REST API
                 |
                 v
          Controller Layer
                 |
                 v
           Service Layer
                 |
                 v
          Repository Layer
                 |
                 v
           MySQL Database
```

### Controller Layer

Handles incoming HTTP requests and provides REST API endpoints for
student marks management and report generation.

### Service Layer

Implements business logic, CRUD operations, and academic report
generation.

### Repository Layer

Performs database operations using Spring Data JPA and Hibernate.

### Entity Layer

Defines the student marks entity and maps it to the corresponding
MySQL database table.

### DTO Layer

Transfers data between application layers and supports input
validation.

### Exception Handling Layer

Handles invalid requests, validation failures, and nonexistent
student records.

---

## 6. Project Folder Structure

```text
Student-Mark-Management-System/
|
|-- src/
|   |-- main/
|       |-- java/
|       |   |-- com/example/studentmarks/
|       |       |-- controller/
|       |       |-- dto/
|       |       |-- entity/
|       |       |-- exception/
|       |       |-- repository/
|       |       |-- service/
|       |       |-- StudentMarksApplication.java
|       |
|       |-- resources/
|           |-- static/
|           |-- application.properties
|
|-- database/
|   |-- schema.sql
|   |-- demo-data.sql
|   |-- migrate-existing.sql
|
|-- docs/
|   |-- screenshots/
|
|-- .gitignore
|-- pom.xml
|-- README.md
|-- api-tests.http
|-- VIVA.md
```

---

## 7. Software Requirements

The following software is required to execute the project:

- Java Development Kit (JDK) 17 or above.
- Apache Maven.
- MySQL Server 8.
- MySQL Workbench.
- Visual Studio Code.
- Extension Pack for Java.
- Git.
- Google Chrome or any modern web browser.

Verify the Java and Maven installations using the following commands:

```bash
java -version
mvn -version
```

---

## 8. Installation and Setup

### Step 1: Clone the GitHub Repository

```bash
git clone https://github.com/harshithapatilmv/Student-Mark-Management-System.git
```

Navigate to the project directory:

```bash
cd Student-Mark-Management-System
```

### Step 2: Open the Project

Open the project folder in Visual Studio Code.

```bash
code .
```

### Step 3: Configure the MySQL Database

Open MySQL Workbench and connect to the local MySQL server.

Execute the `database/schema.sql` file provided in the project.

The database and table can also be created using the following SQL
commands:

```sql
CREATE DATABASE IF NOT EXISTS student_marks_db;

USE student_marks_db;

CREATE TABLE IF NOT EXISTS StudentMarks (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    USN VARCHAR(20) NOT NULL,
    StudentName VARCHAR(100) NOT NULL,
    Subject VARCHAR(50) NOT NULL,
    Marks INT NOT NULL CHECK (Marks BETWEEN 0 AND 100),
    ExamDate DATE NOT NULL
);
```

To insert sample academic records, execute the `database/demo-data.sql`
file.

For an existing database from an earlier project version, use the
provided `database/migrate-existing.sql` script where applicable.

---

## 9. Database Design

### Database Name

```text
student_marks_db
```

### Table Name

```text
StudentMarks
```

### Table Structure

| Column Name | Data Type | Description |
|-------------|-----------|-------------|
| StudentID | INT | Auto-increment primary key |
| USN | VARCHAR(20) | University Seat Number |
| StudentName | VARCHAR(100) | Name of the student |
| Subject | VARCHAR(50) | Academic subject |
| Marks | INT | Marks obtained between 0 and 100 |
| ExamDate | DATE | Date of examination |

The StudentID uniquely identifies each academic record, while USN
represents the student's university identification number.

---

## 10. Application Configuration

The application.properties file is located at:

```text
src/main/resources/application.properties
```

The database connectivity and Spring Boot configuration are defined
as follows:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_marks_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

spring.datasource.username=${DB_USER:root}
spring.datasource.password=${DB_PASSWORD:}

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
spring.jpa.open-in-view=false

server.port=8080
```

Database credentials are managed using environment variables to avoid
exposing sensitive information in the GitHub repository.

---

## 11. Running the Application

### Windows PowerShell

Open the terminal in Visual Studio Code and execute:

```powershell
$env:DB_USER="root"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"

mvn spring-boot:run
```

### Linux or macOS

```bash
export DB_USER=root
export DB_PASSWORD='YOUR_MYSQL_PASSWORD'

mvn spring-boot:run
```

Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password.

After the Spring Boot application starts successfully, open the
following URL in a web browser:

```text
http://localhost:8080
```

The frontend is served directly by Spring Boot. A separate frontend
server is not required.

---

## 12. REST API Documentation

### Base URL

```text
http://localhost:8080/api/v1/marks
```

### API Endpoints

| HTTP Method | Endpoint | Description | Success Status |
|-------------|----------|-------------|----------------|
| POST | /api/v1/marks | Add student marks | 201 Created |
| GET | /api/v1/marks | Retrieve all records | 200 OK |
| GET | /api/v1/marks/{studentId} | Retrieve a specific record | 200 OK |
| PUT | /api/v1/marks/{studentId} | Update an existing record | 200 OK |
| DELETE | /api/v1/marks/{studentId} | Delete a record | 204 No Content |
| GET | /api/v1/marks/reports/threshold?minMarks=60 | Generate threshold report | 200 OK |
| GET | /api/v1/marks/reports/subject?subject=Java | Generate subject-wise report | 200 OK |
| GET | /api/v1/marks/reports/top?limit=3 | Retrieve top scorers | 200 OK |

---

## 13. CRUD Operations and Sample API Requests

### 13.1 Create Student Record

HTTP Method: POST

Endpoint:

```text
http://localhost:8080/api/v1/marks
```

Sample JSON Request:

```json
{
    "usn": "4AL24CS001",
    "studentName": "Demo Student",
    "subject": "Java",
    "marks": 85,
    "examDate": "2025-01-10"
}
```

Expected Response: `201 Created`

### 13.2 Retrieve All Student Records

HTTP Method: GET

```text
http://localhost:8080/api/v1/marks
```

Expected Response: `200 OK`

### 13.3 Retrieve a Specific Student Record

HTTP Method: GET

```text
http://localhost:8080/api/v1/marks/1
```

Expected Response: `200 OK`

### 13.4 Update Student Record

HTTP Method: PUT

```text
http://localhost:8080/api/v1/marks/1
```

Sample JSON Request:

```json
{
    "usn": "4AL24CS001",
    "studentName": "Demo Student",
    "subject": "Java",
    "marks": 95,
    "examDate": "2025-01-10"
}
```

Expected Response: `200 OK`

### 13.5 Delete Student Record

HTTP Method: DELETE

```text
http://localhost:8080/api/v1/marks/1
```

Expected Response: `204 No Content`

Replace the sample StudentID with an existing record ID before
performing retrieval, update, or deletion operations.

---

## 14. Academic Report Generation

### 14.1 Threshold-Based Report

Retrieves student marks records that satisfy the specified minimum
marks.

```text
GET /api/v1/marks/reports/threshold?minMarks=60
```

This report helps identify students who have achieved a specified
academic performance threshold.

### 14.2 Subject-Wise Report

Retrieves academic records belonging to a particular subject.

```text
GET /api/v1/marks/reports/subject?subject=Java
```

This report helps analyze student performance in individual
academic subjects.

### 14.3 Top Scorers Report

Retrieves the highest-scoring academic records.

```text
GET /api/v1/marks/reports/top?limit=3
```

This report helps identify high-performing students based on their
marks.

---

## 15. Exception Handling and Input Validation

The application uses input validation and centralized exception
handling to maintain data accuracy and provide appropriate HTTP
responses.

| HTTP Status Code | Description |
|------------------|-------------|
| 200 OK | Successful retrieval or update |
| 201 Created | Record created successfully |
| 204 No Content | Record deleted successfully |
| 400 Bad Request | Invalid input or validation failure |
| 404 Not Found | Requested record does not exist |

The validation mechanism ensures that:

- Student details are not left empty.
- Marks are within the range of 0 to 100.
- Student names contain valid characters.
- Examination dates are valid.
- Subject information is provided.
- Invalid record IDs are handled appropriately.

---

## 16. Database Verification

The MySQL database can be verified by executing the following SQL
commands in MySQL Workbench:

```sql
USE student_marks_db;

SELECT * FROM StudentMarks;
```

### Threshold-Based Database Query

```sql
SELECT * FROM StudentMarks
WHERE Marks >= 60;
```

### Subject-Wise Database Query

```sql
SELECT * FROM StudentMarks
WHERE Subject = 'Java';
```

### Top Scorers Database Query

```sql
SELECT * FROM StudentMarks
ORDER BY Marks DESC
LIMIT 3;
```

### Average Marks Query

```sql
SELECT AVG(Marks) AS AverageMarks
FROM StudentMarks;
```

### Highest Marks Query

```sql
SELECT MAX(Marks) AS HighestMarks
FROM StudentMarks;
```

These queries help verify database connectivity, persistent storage,
academic records, and report generation.

---

## 17. Application Testing

The following test cases are designed to verify the functionality
and reliability of the application.

| Test Case | Expected Result |
|-----------|-----------------|
| Add valid student record | Record created successfully |
| Retrieve all records | Student records displayed |
| Update existing record | Record updated successfully |
| Delete existing record | Record removed successfully |
| Enter marks above 100 | Validation error displayed |
| Enter negative marks | Validation error displayed |
| Submit empty mandatory fields | Validation error displayed |
| Enter a future examination date | Validation error displayed |
| Request nonexistent record | 404 Not Found |
| Generate threshold report | Matching records displayed |
| Generate subject-wise report | Subject-specific records displayed |
| Generate top scorers report | Highest-scoring records displayed |
| Refresh the application | Stored records remain available |
| Export CSV | Academic records exported |

Additional REST API test requests are provided in the
`api-tests.http` file.

---

## 18. GitHub Upload and Documentation

The Student Marks Management System is organized into a clean and
well-structured repository containing the complete Spring Boot
source code, frontend implementation, MySQL database scripts,
configuration files, and comprehensive project documentation.

The README.md provides detailed information about the project
overview, objectives, technologies used, system architecture,
installation procedures, database configuration, application
execution, REST API endpoints, and testing procedures.

The application.properties file uses environment variables for
secure database connectivity. The .gitignore file excludes
unnecessary build artifacts, temporary files, and sensitive
configuration files.

Meaningful Git commits support proper version control, project
maintainability, and development tracking.

Live application execution, database records, and report outputs
can be documented through execution screenshots provided at the
end of this README.

### Recommended Commit History

| Commit | Description |
|--------|-------------|
| Commit 1 | Initial project setup and Maven configuration |
| Commit 2 | Implement Spring Boot backend and database connectivity |
| Commit 3 | Implement student marks CRUD operations |
| Commit 4 | Develop frontend dashboard and academic analytics |
| Commit 5 | Implement report generation and input validation |
| Commit 6 | Add README documentation and API testing instructions |
| Commit 7 | Add verified execution and database output screenshots |

### Repository Management

The following files and directories should be excluded from GitHub:

```gitignore
target/
*.class
*.log
.env
application-local.properties
.idea/
```

Sensitive information such as database passwords should never be
committed to the repository.

---

## 19. Troubleshooting

| Issue | Solution |
|-------|----------|
| MySQL access denied | Verify database username and password |
| Database connection failure | Ensure MySQL Server is running |
| Schema validation failure | Verify the database and table structure |
| Port 8080 already in use | Stop the conflicting application |
| Maven command not recognized | Install Maven and configure PATH |
| Bootstrap styles not loading | Verify internet connectivity |
| Application fails to start | Verify Java and database configuration |
| API returns 404 | Verify the endpoint and StudentID |

---

## 20. Future Enhancements

The following features can be considered for future development:

- Administrator and student authentication.
- Role-based access control.
- Student profile management.
- Semester-wise academic performance tracking.
- PDF report generation.
- Automated email notifications.
- Cloud deployment.
- Automated unit and integration testing.
- Advanced academic performance analysis.
- Mobile application integration.

---

## 21. Conclusion

The MarkSpace Ultimate – Student Marks Management System demonstrates
the successful integration of Java, Spring Boot, RESTful APIs,
MySQL database management, and modern frontend technologies.

The application provides an efficient platform for managing student
academic records, performing CRUD operations, generating reports,
validating user input, and visualizing academic performance.

The layered architecture, structured source code, environment-based
database configuration, and comprehensive documentation support
project maintainability, security, and reproducibility.

The project demonstrates practical knowledge of full-stack
application development, database management, REST API
implementation, and GitHub-based version control.

---

### GitHub Profile

https://github.com/harshithapatilmv

### GitHub Repository

[Student Mark Management System](https://github.com/harshithapatilmv/Student-Mark-Management-System)

---

## 23. Execution Screenshots and Output Results



##output : 1

<img width="1860" height="970" alt="dashboard" src="https://github.com/user-attachments/assets/9e876eab-229a-4d2f-902f-3e1020668785" />

##output : 2

<img width="1836" height="967" alt="Add record" src="https://github.com/user-attachments/assets/220b666a-ba04-420f-8e32-29868e7897d6" />

##output : 3

<img width="1836" height="962" alt="reports" src="https://github.com/user-attachments/assets/af287950-71b8-420c-bd47-f798d3af54e9" />

##output : 4

<img width="1512" height="862" alt="student records" src="https://github.com/user-attachments/assets/b070aaaa-b29a-4435-96a5-89c72e39d86c" />

##output : 5

<img width="1837" height="881" alt="Delete records" src="https://github.com/user-attachments/assets/5351777d-e858-4e44-aafd-f36ab7c54079" />

##output : 6

<img width="1905" height="700" alt="student report card" src="https://github.com/user-attachments/assets/b7a90950-19c0-462a-bb30-56c868996db3" />


##output : 7

<img width="1027" height="772" alt="Edit records" src="https://github.com/user-attachments/assets/695a6031-bdbb-419b-890d-2c1a2e23cef4" />





















