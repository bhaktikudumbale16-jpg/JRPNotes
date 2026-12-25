
import { useState } from "react";
import { tyBcaSemesterV } from "../data/tyBcaSemesterV";
import "./TYBCASemesterV.css";

function TYBCASemesterV() {
  const [search, setSearch] = useState("");
  const [openSubject, setOpenSubject] = useState(null);

  const filteredSubjects = tyBcaSemesterV.subjects.filter(
    (subject) =>
      `${subject.name} ${subject.code} ${subject.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <main className="ty-notes-page">
      <section className="ty-notes-hero">
        <span className="ty-eyebrow">LEARNING PORTAL / TY BCA</span>

        <h1>TY BCA Study Materials</h1>

        <p>
          Access semester-wise subjects, unit-wise notes,
          study resources and previous question papers.
        </p>

        <div className="ty-academic-info">
          <span>Academic Year: {tyBcaSemesterV.academicYear}</span>
          <span>{tyBcaSemesterV.semester}</span>
          <span>SNDT Women’s University</span>
        </div>
      </section>

      <section className="ty-notes-content">
        <div className="ty-section-heading">
          <div>
            <span className="ty-eyebrow">YOUR STUDY SPACE</span>
            <h2>{tyBcaSemesterV.semester} Subjects</h2>
          </div>

          <span className="ty-subject-count">
            {filteredSubjects.length} Subjects
          </span>
        </div>

        <input
          className="ty-search"
          type="search"
          placeholder="Search your subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredSubjects.length > 0 ? (
          <div className="ty-subject-grid">
            {filteredSubjects.map((subject) => (
              <article className="ty-subject-card" key={subject.id}>
                <div className="ty-subject-icon">📚</div>

                <h3>{subject.name}</h3>
                <p>{subject.description}</p>

                <span className="ty-subject-category">{subject.category}</span>

                <div className="ty-subject-meta">
                  <span>{subject.code}</span>
                  <span>{subject.units.length} Study Units</span>
                </div>

                <button
                  type="button"
                  className="ty-view-button"
                  aria-expanded={openSubject === subject.id}
                  onClick={() => setOpenSubject(openSubject === subject.id ? null : subject.id)}
                >
                  {openSubject === subject.id ? "Hide Notes ↑" : "Open Study Notes →"}
                </button>
                {openSubject === subject.id && (
                  <div className="ty-unit-list">
                    {subject.units.map((unit, index) => (
                      <details className="ty-unit" key={unit.title} open={index === 0}>
                        <summary>Unit {index + 1}: {unit.title}</summary>
                        <p>{unit.notes}</p>
                      </details>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="ty-empty-state">
            <div className="ty-empty-icon">📖</div>
            <h3>
              {search
                ? "No matching subjects found"
                : "Subjects are coming soon"}
            </h3>
            <p>
              The official college syllabus will be used to
              add the correct subjects, units and notes here.
            </p>
          </div>
        )}

        <p className="ty-syllabus-source">
          These are concise revision notes based on the university course outline. Check the
          <a href={tyBcaSemesterV.syllabusUrl} target="_blank" rel="noreferrer"> official SNDT syllabus</a>
          for the full curriculum and assessment details.
        </p>
      </section>
    </main>
  );
}

export default TYBCASemesterV;
