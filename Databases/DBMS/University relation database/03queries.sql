-- 1. Students enrolled in "Database Systems"
SELECT s.student_id, s.name, s.email, s.age, e.grade
FROM students s
JOIN enrollments e ON s.student_id = e.student_id
JOIN courses c ON e.course_id = c.course_id
WHERE c.title = 'Database Systems';

-- 2. All courses with instructor names
SELECT c.course_id, c.title, c.credits, i.name AS instructor_name, i.department
FROM courses c
LEFT JOIN instructors i ON c.instructor_id = i.instructor_id
ORDER BY c.course_id;

-- 3. Students not enrolled in any course
SELECT s.student_id, s.name, s.email
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id
WHERE e.student_id IS NULL;

-- 4. Update a student's email address
UPDATE students
SET email = 'amina.benali.new@univ.edu'
WHERE student_id = 1;

-- 5. Delete a course by ID
DELETE FROM courses
WHERE course_id = 3;