# Student Mark Management System
Java 17+, Spring Boot 3.4.5, Maven, MySQL 8, HTML5/CSS3/JS/Bootstrap 5.

## Run in VS Code (Windows)
1. Install JDK 17 or 21, Maven, VS Code Extension Pack for Java, MySQL Server and MySQL Workbench. Verify `java -version` and `mvn -version` in a new terminal.
2. Connect Workbench to your running local MySQL server (port 3306). Open and execute `database/schema.sql` using the lightning button. Optionally run `database/demo-data.sql` once.
3. Open the extracted project folder (the one containing pom.xml) in VS Code.
4. In the PowerShell terminal set your actual MySQL credentials:
   ```powershell
   $env:DB_USER="root"
   $env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
   mvn spring-boot:run
   ```
   On macOS/Linux: `export DB_USER=root; export DB_PASSWORD='your-password'; mvn spring-boot:run`.
5. Open http://localhost:8080 in Chrome. Do not use Live Server. Internet is needed for Bootstrap CDN and the first Maven dependency download.
6. Verify persistence in Workbench: `USE student_marks_db; SELECT * FROM StudentMarks;`

## API
Base: `/api/v1/marks`
| Method | Path relative to base | Success |
|---|---|---|
| POST | empty | 201 |
| GET | empty | 200 |
| GET | /{studentId} | 200 |
| PUT | /{studentId} | 200 |
| DELETE | /{studentId} | 204 |
| GET | /reports/threshold?minMarks=60 | 200 |
| GET | /reports/subject?subject=Java | 200 |
| GET | /reports/top?limit=3 | 200 |

POST/PUT JSON: `{"studentName":"Demo Student","subject":"Java","marks":85,"examDate":"2025-01-10"}`.
Invalid input returns 400; missing ID returns 404. DELETE has no response body.
Top limit is 1–1000. Ties are ordered by ID. UI pass/fail uses 40 as an illustrative threshold, not a required business rule. Exam dates cannot be in the future.

## Demo checklist
- Add a record, edit its marks, refresh to prove persistence, delete it.
- Show threshold, subject (case-insensitive), top 3 and Show all.
- Try marks 101, blank subject and a future date. Use API tests to demonstrate server validation.
- Run SELECT in Workbench. Capture actual screenshots of dashboard, reports, validation and database.
- Check browser DevTools Console and Network. Verify HTTP status codes.
- GitHub: initialize git, commit source, create a repository and push. Add your real screenshots under docs/screenshots. Never commit passwords or target/. No live screenshots or GitHub history are supplied because they must reflect your own execution.

## Troubleshooting
Access denied: check DB_USER/DB_PASSWORD in the same terminal. Communications link failure: start MySQL Server. Schema validation failure: execute schema.sql. Port 8080 occupied: stop the other application. Maven not recognized: install Maven and add its bin directory to PATH. Bootstrap unavailable: check internet access.
See VIVA.md and api-tests.http for presentation preparation.

## Advanced dashboard features
Live KPI cards (count, average, highest, pass rate, below threshold), marks distribution and subject average charts, instant search, sorting, eight-row pagination, CSV export of all matching rows, printable reports, persistent light/dark theme. Analytics reflect the active server report and local search, not just the current page. CSV export neutralizes common spreadsheet formula prefixes. No extra JavaScript chart dependency is needed.

## Ultimate edition
Sidebar navigation, grade badges and filters, exam date range filters, individual record report-card modal, top-five leaderboard, academic insights, grade distribution and monthly performance charts. These additions are client-side analytics on the active REST report. Grade bands and 40-mark pass threshold are illustrative institutional rules. Unique student names are not guaranteed unique identities because the supplied schema identifies mark records rather than separate students.

## Project Output Screenshots

### 1. Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### 2. Add Student
![Add Student](docs/screenshots/add-student.png)

### 3. Edit Student
![Edit Student](docs/screenshots/edit-student.png)

### 4. Delete Student
![Delete Student](docs/screenshots/delete-student.png)

### 5. Threshold Report
![Threshold Report](docs/screenshots/threshold-report.png)

### 6. Subject-wise Report
![Subject Report](docs/screenshots/subject-report.png)

### 7. Top Scorers
![Top Scorers](docs/screenshots/top-scorers.png)

### 8. Academic Analytics
![Analytics](docs/screenshots/analytics.png)

### 9. Input Validation
![Validation](docs/screenshots/validation.png)

### 10. MySQL Database
![Database](docs/screenshots/mysql-database.png)

