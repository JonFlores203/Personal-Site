import IconChip from "./IconChip.jsx";

// Single project card. Data comes from src/data/projects.js
// Add an `icon` (Lucide component) to each project for personality.
export default function ProjectCard({ project }) {
  const { title, status, description, tags = [], gitlink, pagelink, icon } = project;
  return (
    <div className="box project">
      <header>
        <IconChip icon={icon} placeholder={title} title={title} />
        <div className="title-row">
          <h3>{title}</h3>
          <span className="tiny muted">
            <span className={`status-dot ${status?.toLowerCase() === "active" ? "" : "idle"}`} />
            {status}
          </span>
        </div>
      </header>
      <p className="desc">{description}</p>
      <div>
        {tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      {pagelink && (
        <div>
          <a href={pagelink} target="_blank" rel="noreferrer noopener">
            Learn More &gt;
          </a>
        </div>
      )}
      {gitlink && (
        <div>
          <a href={gitlink} target="_blank" rel="noreferrer noopener">
            GitHub &gt;
          </a>
        </div>
      )}
    </div>
  );
}
