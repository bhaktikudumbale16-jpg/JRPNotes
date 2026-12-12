
import { FileText, Download } from "lucide-react";

function ResourceCard({ resource }) {
  return (
    <article className="resource-card">
      <FileText size={25} />
      <div className="resource-info">
        <h3>{resource.title}</h3>
        <p>
          {resource.course || "Academic Resource"}
          {resource.semester ? ` · Semester ${resource.semester}` : ""}
        </p>
      </div>
      {resource.fileUrl && (
        <a href={resource.fileUrl} target="_blank" rel="noreferrer"
          className="download-link" aria-label="Open resource">
          <Download size={19} />
        </a>
      )}
    </article>
  );
}

export default ResourceCard;
