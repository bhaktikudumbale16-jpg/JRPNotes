
import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";
import Loading from "../components/Loading";
import courses from "../data/courses";
import { getNotes } from "../services/noteService";

function PreviousPapers() {
  const [papers, setPapers] = useState([]);
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNotes()
      .then((data) => {
        const items = Array.isArray(data) ? data : data.notes || [];
        setPapers(items.filter((item) =>
          String(item.type || item.category || "").toLowerCase().includes("paper")
        ));
      })
      .catch(() => setPapers([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = papers.filter((paper) => {
    const title = paper.title || paper.subject || "";
    return (
      (!course || String(paper.courseId || paper.course) === course) &&
      (!year || String(paper.year) === year) &&
      title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      <PageHeader
        title="Previous Question Papers"
        subtitle="Practice with previous examination papers."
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

          <select className="form-select" value={year}
            onChange={(e) => setYear(e.target.value)}>
            <option value="">All Years</option>
            {Array.from({ length: 10 }, (_, i) => {
              const value = new Date().getFullYear() - i;
              return <option key={value} value={value}>{value}</option>;
            })}
          </select>

          <SearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? <Loading /> : filtered.length ? (
          <div className="resource-list">
            {filtered.map((paper) => (
              <ResourceCard key={paper._id || paper.id} resource={{
                ...paper,
                fileUrl: paper.fileUrl || paper.pdfUrl || paper.file,
              }} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No previous papers found.</p>
        )}
      </section>
    </>
  );
}

export default PreviousPapers;
