INSERT INTO students (name, email, age) VALUES
    ('Amina Benali', 'amina.benali@univ.edu', 20),
    ('Karim Mansouri', 'karim.mansouri@univ.edu', 22),
    ('Sofia Haddad', 'sofia.haddad@univ.edu', 19);

INSERT INTO instructors (name, department) VALUES
    ('Dr. Nadia Khelifi', 'Computer Science'),
    ('Prof. David Chen', 'Mathematics'),
    ('Dr. Samira Meziane', 'Information Systems');

INSERT INTO courses (title, credits, instructor_id) VALUES
    ('Database Systems', 4, 1),
    ('Linear Algebra', 3, 2),
    ('Software Engineering', 3, 3);

-- Sofia Haddad (student_id = 3) is intentionally left unenrolled
INSERT INTO enrollments (student_id, course_id, grade) VALUES
    (1, 1, 'A'),
    (2, 1, 'B'),
    (1, 2, 'A'),
    (2, 3, 'C');