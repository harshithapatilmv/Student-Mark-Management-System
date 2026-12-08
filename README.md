# MarkSpace Ultimate – Student Marks Management System

## 1. Project Overview

MarkSpace Ultimate is a full-stack Student Marks Management System developed using Spring Boot, Java, MySQL, and modern frontend technologies. The application provides an efficient and user-friendly platform for managing student academic records, performing CRUD operations, generating performance reports, and visualizing academic analytics.

The system integrates a RESTful backend with an interactive frontend dashboard and a MySQL database to ensure persistent data storage, input validation, and efficient academic record management.

## 2. Project Objectives

- To develop a full-stack web application using Spring Boot.
- To implement RESTful APIs for student marks management.
- To perform Create, Read, Update, and Delete (CRUD) operations.
- To integrate MySQL for persistent database storage.
- To generate subject-wise, threshold-based, and top-scorer reports.
- To provide interactive academic performance visualization.
- To implement client-side and server-side input validation.
- To maintain proper project documentation and version control using GitHub.

## 3. Key Features

### Student Marks Management

- Add new student marks records.
- View all student records.
- Search and filter student records.
- Update existing student details and marks.
- Delete student records.
- Maintain USN separately from the internal record ID.
- Store subject, marks, and examination date.

### Report Generation

- Threshold-based marks report.
- Subject-wise performance report.
- Top scorers report.
- Individual student marks report card.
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
- Top-five leaderboard.
- Academic performance insights.

### User Interface

- Responsive dashboard.
- Sidebar navigation.
- Light and dark modes.
- Grade badges.
- Instant search and sorting.
- Pagination.
- Subject and grade filters.
- Examination date range filters.

### Input Validation

- Student names accept letters and spaces only.
- Marks must be between 0 and 100.
- Mandatory fields cannot be left empty.
- Examination dates cannot be in the future.
- Subjects can be selected through dropdown menus.
- Invalid API requests return appropriate error responses.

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
| Git and GitHub | Version control and repository management |
| VS Code | Development environment |
| MySQL Workbench | Database administration |

## 5. System Architecture

The application follows a layered architecture to ensure modularity,
maintainability, and separation of responsibilities.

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

Handles incoming HTTP requests and returns appropriate responses
through REST API endpoints.

### Service Layer

Implements business logic, student marks management, and report
generation.

### Repository Layer

Performs database operations using Spring Data JPA.

### Entity Layer

Defines the student marks entity and its corresponding database table.

### DTO Layer

Transfers data between application layers and supports input validation.

### Exception Handling Layer

Handles invalid requests, validation errors, and missing records.

## 6. Project Folder Structure

```text
markspace-ultimate/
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
|           |   |-- css/
|           |   |-- js/
|           |   |-- index.html
|           |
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
|-- GITHUB-SUBMISSION.md
```

## 7. Software Requirements

Before running the application, install the following software:

- Java Development Kit (JDK) 17 or above.
- Apache Maven.
- MySQL Server 8.
- MySQL Workbench.
- Visual Studio Code.
- Extension Pack for Java in VS Code.
- Git.
- Google Chrome or another modern web browser.

Verify Java and Maven installation using:

```bash
java -version
mvn -version
```

## 8. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/markspace-ultimate.git
```

Navigate to the project directory:

```bash
cd markspace-ultimate
```

Replace YOUR_USERNAME with the actual GitHub username.

### Step 2: Database Configuration

Open MySQL Workbench and connect to the local MySQL server.

Execute the database/schema.sql file provided in the project.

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

For sample records, execute the database/demo-data.sql file once.

For an existing database from the previous project edition, execute
database/migrate-existing.sql once instead of schema.sql and replace
temporary USNs with actual USNs.

## 9. Database Table Structure

### Table Name: StudentMarks

| Column Name | Data Type | Description |
|-------------|-----------|-------------|
| StudentID | INT | Auto-increment primary key |
| USN | VARCHAR(20) | University Seat Number |
| StudentName | VARCHAR(100) | Name of the student |
| Subject | VARCHAR(50) | Academic subject |
| Marks | INT | Marks obtained between 0 and 100 |
| ExamDate | DATE | Date of examination |

StudentID uniquely identifies each marks record. USN represents the
student's university identification number.

## 10. Application Configuration

The application.properties file is located at:

src/main/resources/application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_marks_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

spring.datasource.username=${DB_USER:root}
spring.datasource.password=${DB_PASSWORD:}

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
spring.jpa.open-in-view=false

server.port=8080
```

Database credentials are configured using environment variables to
prevent sensitive information from being exposed in the GitHub
repository.

## 11. Running the Application

### Windows PowerShell

Open the project folder in VS Code and execute:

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

After the Spring Boot application starts successfully, open the
following URL in a web browser:

http://localhost:8080

The frontend is served directly by Spring Boot. A separate Live Server
is not required.

Internet connectivity is required for the initial Maven dependency
download and Bootstrap CDN resources.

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
| GET | /api/v1/marks/reports/threshold?minMarks=60 | Retrieve threshold-based report | 200 OK |
| GET | /api/v1/marks/reports/subject?subject=Java | Retrieve subject-wise report | 200 OK |
| GET | /api/v1/marks/reports/top?limit=3 | Retrieve top scorers | 200 OK |

## 13. Sample API Requests

### Add Student Marks

Method: POST

Endpoint:

```text
http://localhost:8080/api/v1/marks
```

Request Body:

```json
{
    "usn": "4AL24CS217",
    "studentName": "Demo Student",
    "subject": "Java",
    "marks": 85,
    "examDate": "2025-01-10"
}
```

Expected Status: 201 Created

### Retrieve All Student Records

Method: GET

```text
http://localhost:8080/api/v1/marks
```

Expected Status: 200 OK

### Retrieve a Specific Record

Method: GET

```text
http://localhost:8080/api/v1/marks/1
```

Expected Status: 200 OK

### Update Student Marks

Method: PUT

```text
http://localhost:8080/api/v1/marks/1
```

Request Body:

```json
{
    "usn": "4AL24CS217",
    "studentName": "Updated Student",
    "subject": "Java",
    "marks": 90,
    "examDate": "2025-01-10"
}
```

Expected Status: 200 OK

### Delete Student Record

Method: DELETE

```text
http://localhost:8080/api/v1/marks/1
```

Expected Status: 204 No Content

Replace the sample record ID with an existing StudentID before
performing retrieval, update, or deletion.

## 14. Report Generation

### Threshold-Based Report

Retrieves student marks records satisfying the specified minimum marks.

```text
GET /api/v1/marks/reports/threshold?minMarks=60
```

### Subject-Wise Report

Retrieves academic records belonging to the specified subject.
Subject matching is case-insensitive.

```text
GET /api/v1/marks/reports/subject?subject=Java
```

### Top Scorers Report

Retrieves the highest-scoring academic records.

```text
GET /api/v1/marks/reports/top?limit=3
```

The top scorers report supports a limit between 1 and 1000.
Records with equal marks are ordered by their internal ID.

## 15. Error Handling and Validation

The application implements centralized exception handling and input
validation to maintain data accuracy and provide appropriate HTTP
responses.

| Status Code | Description |
|-------------|-------------|
| 200 OK | Successful retrieval or update |
| 201 Created | Record created successfully |
| 204 No Content | Record deleted successfully |
| 400 Bad Request | Invalid input or validation failure |
| 404 Not Found | Requested record does not exist |

Validation includes:

- Mandatory student details.
- Valid student names.
- Marks within the range of 0 to 100.
- Valid examination dates.
- Valid subject information.
- Handling of nonexistent record IDs.

The dashboard uses 40 marks as an illustrative passing threshold.
Grade bands are illustrative academic rules.

## 16. Database Verification

To verify that student marks records are stored in the MySQL database,
execute the following queries in MySQL Workbench:

```sql
USE student_marks_db;

SELECT * FROM StudentMarks;
```

The query displays the stored academic records, including StudentID,
USN, student name, subject, marks, and examination date.

Database persistence can be verified by adding or updating a record
through the application, refreshing the browser, and executing the
SELECT query.

## 17. Project Output Screenshots

The following screenshots are included as reference evidence of the
application interface and functionality.

Note: The supplied screenshots belong to the original project edition.
They should be replaced with verified screenshots of the current
application before final submission.

### 17.1 Main Dashboard

Displays the main application interface, academic statistics, and
student marks records.

![Main Dashboard](<img width="1860" height="970" alt="dashboard" src="https://github.com/user-attachments/assets/9e876eab-229a-4d2f-902f-3e1020668785" />)

### 17.2 Add Student Record

Demonstrates the student marks entry functionality.

![Add Student](docs/screenshots/add-student.png)

### 17.3 Edit Student Record

Demonstrates modification of existing academic records.

![Edit Student](docs/screenshots/edit-student.png)

### 17.4 Delete Student Record

Demonstrates deletion of student marks records.

![Delete Student](docs/screenshots/delete-student.png)

### 17.5 Threshold-Based Report

Displays records satisfying the specified minimum marks.

![Threshold Report](docs/screenshots/threshold-report.png)

### 17.6 Subject-Wise Report

Displays academic records filtered according to the selected subject.

![Subject Report](docs/screenshots/subject-report.png)

### 17.7 Top Scorers Report

Displays the highest-scoring academic records.

![Top Scorers](docs/screenshots/top-scorers.png)

### 17.8 Academic Analytics

Displays graphical representations of academic performance.

![Academic Analytics](docs/screenshots/analytics.png)

### 17.9 Input Validation

Demonstrates validation of incorrect or incomplete input.

![Input Validation](docs/screenshots/validation.png)

### 17.10 MySQL Database Output

Displays student marks records stored in the MySQL database.

![MySQL Database](docs/screenshots/mysql-database.png)

## 18. Application Testing

The following test cases are provided to verify application
functionality.

| Test Case | Expected Result |
|-----------|-----------------|
| Add valid student record | Record created successfully |
| Retrieve all records | Student marks records displayed |
| Update existing record | Record updated successfully |
| Delete existing record | Record removed successfully |
| Enter marks above 100 | Validation error displayed |
| Enter marks below 0 | Validation error displayed |
| Submit empty mandatory fields | Validation error displayed |
| Enter a future examination date | Validation error displayed |
| Request nonexistent record | 404 Not Found |
| Generate threshold report | Matching records displayed |
| Generate subject report | Subject-specific records displayed |
| Generate top scorers report | Highest-scoring records displayed |
| Refresh after adding a record | Database record remains available |
| Export CSV | Matching records exported |

Additional REST API test requests are available in api-tests.http.

The expected results must be verified through actual application
execution.

## 19. GitHub Repository Management

The project is organized to maintain a clean and structured GitHub
repository containing source code, database scripts, configuration
files, documentation, and execution screenshots.

The .gitignore file excludes unnecessary build artifacts, temporary
files, and sensitive local configuration files.

Database passwords must not be committed to GitHub.

### Recommended Git Commit History

| Commit | Description |
|--------|-------------|
| Commit 1 | Add Spring Boot backend and MySQL database schema |
| Commit 2 | Implement frontend dashboard and academic reports |
| Commit 3 | Add project documentation and API test requests |
| Commit 4 | Add verified execution and database screenshots |

### GitHub Upload Commands

```bash
git init -b main

git add .gitignore pom.xml src/main/java src/main/resources/application.properties database

git commit -m "Add Spring Boot backend and MySQL database schema"

git add src/main/resources/static

git commit -m "Add frontend dashboard and academic reports"

git add README.md VIVA.md api-tests.http GITHUB-SUBMISSION.md docs

git commit -m "Add documentation, API tests and reference screenshots"

git remote add origin https://github.com/YOUR_USERNAME/markspace-ultimate.git

git push -u origin main
```

After verifying the current application and capturing live screenshots:

```bash
git add docs/screenshots README.md

git commit -m "Add verified execution and database screenshots"

git push
```

## 20. Troubleshooting

| Issue | Solution |
|-------|----------|
| MySQL access denied | Verify DB_USER and DB_PASSWORD |
| Database connection failure | Ensure MySQL Server is running |
| Schema validation failure | Verify the database schema and migration |
| Port 8080 already in use | Stop the conflicting application |
| Maven command not recognized | Install Maven and configure PATH |
| Bootstrap styles not loading | Verify internet connectivity |
| Application fails to start | Verify Java version and database configuration |

## 21. Future Enhancements

The following features can be considered for future development:

- Administrator and student authentication.
- Role-based access control.
- Separate student profile management.
- Semester-wise performance tracking.
- PDF report generation.
- Automated email notifications.
- Cloud deployment.
- Automated unit and integration testing.
- Advanced academic performance analysis.

## 22. Conclusion

MarkSpace Ultimate – Student Marks Management System demonstrates
the integration of Spring Boot, RESTful APIs, MySQL database
management, and modern frontend development.

The application provides student marks management, CRUD operations,
input validation, report generation, and interactive academic
analytics through a responsive dashboard.

The layered architecture, environment-based database configuration,
structured source code, and comprehensive documentation support
maintainability and reproducibility.

A clean GitHub repository, meaningful commit history, and verified
application and database screenshots ensure proper version control
and effective project presentation.

## 23. Author Details

- Student Name: YOUR_NAME
- USN: YOUR_USN
- Department: YOUR_DEPARTMENT
- College: YOUR_COLLEGE
- Project Title: MarkSpace Ultimate – Student Marks Management System

## 24. GitHub Repository

https://github.com/YOUR_USERNAME/markspace-ultimate

---

**MarkSpace Ultimate – Student Marks Management System**

Developed using Java, Spring Boot, MySQL, and modern web technologies.




<img width="1860" height="970" alt="dashboard" src="https://github.com/user-attachments/assets/9e876eab-229a-4d2f-902f-3e1020668785" />
<img width="1836" height="967" alt="Add record" src="https://github.com/user-attachments/assets/220b666a-ba04-420f-8e32-29868e7897d6" />
<img width="1836" height="962" alt="reports" src="https://github.com/user-attachments/assets/af287950-71b8-420c-bd47-f798d3af54e9" />
