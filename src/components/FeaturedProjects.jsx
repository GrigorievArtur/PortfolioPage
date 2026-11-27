import CoffeeProject from "./CoffeeProject";
import Icon from "./Icon";
import SimeProject from "./SimeProject";

export default function FeaturedProjects() {
  return (
    <section
      className="section projectsSection"
      id="projects"
      aria-labelledby="projectsTitle"
    >
      <h2 className="sectionTitle" id="projectsTitle">
        Featured projects
      </h2>

      <div className="projectGrid">
        <CoffeeProject />
        <SimeProject />
      </div>

      <div className="projectIndexLink">
        <a
          className="projectLink projectLinkPrimary projectLinkLarge"
          href="projects.html"
        >
          Show more projects
          <Icon className="linkIcon" name="next" />
        </a>
      </div>
    </section>
  );
}
