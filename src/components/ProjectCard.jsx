import blackDisk from "../../assets/photos/black.webp";
import blueDisk from "../../assets/photos/blue.webp";
import Icon from "./Icon";
import Screenshot from "./Screenshot";

export default function ProjectCard({
  id,
  title,
  blue,
  closedSource,
  articleHref,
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
        <h3 id={titleId}>{title}</h3>
        <img
          className={diskClass}
          src={disk}
          alt=""
          width="46"
          height="47"
          loading="lazy"
        />
      </header>
      {closedSource && <p className="caseStudyTag">Closed source</p>}
      {articleHref ? (
        <figure className="projectPreview">
          <img
            src={image}
            alt={alt}
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <figcaption>{caption}</figcaption>
        </figure>
      ) : (
        <Screenshot
          id={id}
          src={image}
          alt={alt}
          caption={caption}
          title={title}
        />
      )}
      <p className="projectSummary">{description}</p>
      <p className="projectStack">{technologies.join(", ")}</p>
      <div className="projectLinks">
        {articleHref ? (
          <a
            className="projectLink projectLinkPrimary projectCardDestination"
            href={articleHref}
          >
            Read the case study
            <Icon className="linkIcon" name="next" />
          </a>
        ) : (
          children
        )}
      </div>
    </article>
  );
}
