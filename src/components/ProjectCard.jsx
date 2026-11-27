import blackDisk from "../../assets/photos/black.webp";
import blueDisk from "../../assets/photos/blue.webp";
import Screenshot from "./Screenshot";

export default function ProjectCard({
  id,
  label,
  title,
  featured,
  blue,
  image,
  alt,
  caption,
  description,
  technologies,
  children,
}) {
  const titleId = id + "Title";
  const disk = blue ? blueDisk : blackDisk;
  const diskClass = blue ? "projectDisk projectDiskBlue" : "projectDisk";

  return (
    <article className="projectCard" aria-labelledby={titleId}>
      <header className="projectCardHead">
        <p className="projectEyebrow">{label}</p>
        {featured ? (
          <h3 id={titleId}>{title}</h3>
        ) : (
          <h2 id={titleId}>{title}</h2>
        )}
        <img
          className={diskClass}
          src={disk}
          alt=""
          width="46"
          height="47"
          loading="lazy"
        />
      </header>
      <Screenshot
        id={id}
        src={image}
        alt={alt}
        caption={caption}
        title={title}
      />
      <p className="projectSummary">{description}</p>
      <ul className="projectStack" role="list" aria-label="Technologies">
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <div className="projectLinks">{children}</div>
    </article>
  );
}
