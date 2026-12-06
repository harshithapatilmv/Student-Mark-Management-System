USE student_marks_db;
-- Run once on the original schema only. Existing records are preserved.
ALTER TABLE StudentMarks ADD COLUMN USN VARCHAR(20) NULL AFTER StudentID;
UPDATE StudentMarks SET USN=CONCAT('TEMP',StudentID) WHERE USN IS NULL;
ALTER TABLE StudentMarks MODIFY USN VARCHAR(20) NOT NULL;
-- Replace TEMP USNs with actual USNs using Edit in the application.
