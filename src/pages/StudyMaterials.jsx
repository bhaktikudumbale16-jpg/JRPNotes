
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";
import Loading from "../components/Loading";
import courses from "../data/courses";
import { getNotes } from "../services/noteService";

function StudyMaterials() {
  const [params] = useSearchParams();
  const [course, setCourse] = useState(params.get("course") || "");
  const [semester, setSemester] = useState(params.get("semester") || "");
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getNotes()
      .then((data) => {
        if (active) setNotes(Array.isArray(data) ? data : data.notes || []);
      })
      .catch(() => {
        if (active) setError("Unable to load study materials. Please try again later.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const filtered = notes.filter((note) => {
    const title = note.title || note.subject || "";
    const matchesSearch = title.toLowerCase().includes(search.toLowerCase());
    const matchesCourse = !course || String(note.courseId || note.course) === String(course);
    const matchesSemester = !semester || String(note.semester) === String(semester);
    return matchesSearch && matchesCourse && matchesSemester;
  });

  return (
    <>
      <PageHeader
        title="Study Materials"
        subtitle="Find notes and learning resources for your course and semester."
      />

      <section className="container section">
        <div className="filter-row">
          <select className="form-select" value={course}
            onChange={(e) => setCourse(e.target.value)}>
            <option value="">All Courses</option>
            {courses.map((item) => (
              <option key={item.id} value={item.id}>{item.shortName}</option>
            ))}
          </select>

          <select className="form-select" value={semester}
            onChange={(e) => setSemester(e.target.value)}>
            <option value="">All Semesters</option>
            {Array.from({ length: 8 }, (_, i) => (
              <option key={i + 1} value={i + 1}>Semester {i + 1}</option>
            ))}
          </select>

          <SearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? <Loading /> : error ? (
          <p className="error-message">{error}</p>
        ) : filtered.length ? (
          <div className="resource-list">
            {filtered.map((note) => (
              <ResourceCard key={note._id || note.id} resource={{
                ...note,
                fileUrl: note.fileUrl || note.pdfUrl || note.file,
              }} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No study materials found.</p>
        )}
      </section>
    </>
  );
}

export default StudyMaterials;
