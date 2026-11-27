import coffeeScreenshot from "../../assets/projects/coffee.webp";
import simePreview from "../../assets/projects/sime.svg";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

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
        <ProjectCard
          id="coffee"
          title="Good Days Coffee"
          image={coffeeScreenshot}
          alt="Good Days Coffee homepage with the Better coffee. Better days. headline beside a brewing photo"
          caption="React app homepage"
          description="A coffee shop site with a catalog you can filter by roast, configurable bag sizes and grinds, and a shopping bag that survives a reload. Checkout and reservations are demos. No orders or bookings are sent."
          technologies={["React", "Vite", "CSS"]}
        >
          <a
            className="projectLink projectLinkPrimary"
            href="https://grigorievartur.github.io/CoffeeShop-Portfolio/"
            aria-label="Good Days Coffee live demo"
          >
            Live demo
            <Icon className="linkIcon" name="external" />
          </a>
          <a
            className="projectLink"
            href="https://github.com/GrigorievArtur/CoffeeShop-Portfolio"
            aria-label="Good Days Coffee on GitHub"
          >
            GitHub
            <Icon className="linkIcon" name="external" />
          </a>
        </ProjectCard>

        <ProjectCard
          id="sime"
          title="Sime Pipeline"
          blue
          articleHref="sime.html"
          image={simePreview}
          alt="Illustration of a scanned attendance sheet next to a table of extracted marks and their source crop"
          caption="Illustration with fictional sample data"
          description="A closed source tool I built at my previous job to turn scanned school tables into structured data. I labeled cell images by hand and trained a model to read the marks, then built a review step to catch mistakes before export."
          technologies={["Python", "Image classification", "PDF processing"]}
        />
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
