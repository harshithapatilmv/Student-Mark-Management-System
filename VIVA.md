# Viva preparation
**Architecture:** Browser → REST controller → service → repository → MySQL. Responses travel back as JSON DTOs.
**HTML5:** header/main/section/table/form provide semantic structure. Bootstrap grid adapts to screen size; modal handles create/edit.
**JavaScript:** event listeners handle submissions; preventDefault avoids reload. async/await waits for fetch promises; response.ok detects HTTP errors. 204 is handled before JSON parsing. URLSearchParams encodes report values (including spaces). DOM is rebuilt using textContent to avoid injecting user HTML.
**DTO:** JSON keys match Java record components; DTO separates API from entity. @Valid invokes Jakarta validation.
**Spring:** @SpringBootApplication starts auto-configuration; @RestController maps HTTP requests; @Service contains business rules; constructor injection supplies dependencies. JpaRepository is implemented by Spring Data at runtime.
**JPA:** @Entity maps the table, @Id identifies the key, IDENTITY uses MySQL AUTO_INCREMENT. Derived query names express filters. Pageable with PageRequest.of(0, limit) limits sorted results in the database.
**Transactions:** write methods use @Transactional; successful operations commit and runtime failures roll back. Read methods use read-only transactions.
**Validation:** required name/subject, lengths, marks 0–100, past/present date. Client checks improve UX; server checks protect database even when client is bypassed.
**Status codes:** 200 success, 201 created, 204 deleted without body, 400 invalid input, 404 missing record.
**Presentation script:** Explain the problem and architecture, demonstrate add/edit/delete, run three reports, show validation and Workbench rows, explain GitHub README.
**Design decision:** StudentID identifies a mark record as required by the supplied schema; a real multi-exam system could normalize students and marks into separate tables.

**Advanced UI:** Server filters use fetch; search and sorting operate on the returned records. Pagination slices the filtered array. Charts aggregate all matching rows using JavaScript and CSS bars. CSV uses Blob and an object URL; print uses print CSS. Theme preference is stored locally, not in MySQL.

**Ultimate analytics:** Grade and date filters run locally on the active API result; dates are ISO strings so chronological comparisons work. The leaderboard sorts records by marks, then ID. Monthly performance groups exam dates by YYYY-MM. The report card fetches the selected record by ID. These features preserve the original four-layer API.
