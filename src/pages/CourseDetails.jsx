import { Link, useParams } from "react-router-dom";
import Data from "../components/Data";
export default function CourseDetails() {
  const { courseId } = useParams();
  return (
    <>
      <Link to="/dashboard/courses">← All courses</Link>
      <Data type="courses">
        {(items) => {
          const course = items.find((c) => c.id === courseId);
          return course ? (
            <section>
              <em>Course ID {courseId}</em>
              <h1>{course.title}</h1>
              <p>Instructor · {course.instructor}</p>
              {course.topics.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
          ) : (
            <h2>Course not found.</h2>
          );
        }}
      </Data>
    </>
  );
}
