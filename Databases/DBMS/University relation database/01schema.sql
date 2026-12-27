```sql
CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    name       VARCHAR(120) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    age        INT NOT NULL CHECK (age > 17)
);

CREATE TABLE instructors (
    instructor_id SERIAL PRIMARY KEY,
    name          VARCHAR(120) NOT NULL,
    department    VARCHAR(100) NOT NULL
);

CREATE TABLE courses (
    course_id     SERIAL PRIMARY KEY,
    title         VARCHAR(150) NOT NULL UNIQUE,
    credits       INT NOT NULL CHECK (credits > 0),
    instructor_id INT NOT NULL,
    CONSTRAINT fk_courses_instructor
        FOREIGN KEY (instructor_id)
        REFERENCES instructors (instructor_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE enrollments (
    student_id INT NOT NULL,
    course_id  INT NOT NULL,
    grade      VARCHAR(2),
    PRIMARY KEY (student_id, course_id),
    CONSTRAINT fk_enrollments_student
        FOREIGN KEY (student_id)
        REFERENCES students (student_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_enrollments_course
        FOREIGN KEY (course_id)
        REFERENCES courses (course_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT chk_enrollments_grade
        CHECK (grade IS NULL OR grade IN ('A', 'B', 'C', 'D', 'F'))
);