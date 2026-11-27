import coffeeScreenshot from "../../assets/projects/coffee.webp";
import redisScreenshot from "../../assets/projects/redis.webp";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  return (
    <section
      className="section projectsSection"
      id="projects"
      aria-labelledby="projectsTitle"
    >
      <p className="projectEyebrow">PROJECT INDEX / 01 AND 02</p>
      <h2 className="sectionTitle" id="projectsTitle">
        Featured projects
      </h2>

      <div className="projectGrid">
        <ProjectCard
          id="coffee"
          title="Good Days Coffee"
          label="01 / FRONTEND"
          featured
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
          id="redis"
          title="Spring Boot Redis Demo"
          label="02 / BACKEND"
          featured
          blue
          image={redisScreenshot}
          alt="PostService.java source showing cached post reads and cache eviction on updates and deletes"
          caption="Source excerpt: PostService.java"
          description="A REST API for short posts with paginated, sortable listings. H2 stores the posts, while Redis caches individual reads and evicts cached entries when a post changes."
          technologies={["Java", "Spring Boot", "Redis", "H2"]}
        >
          <a
            className="projectLink"
            href="https://github.com/GrigorievArtur/Springboot-Redis-DEMO"
            aria-label="Spring Boot Redis Demo on GitHub"
          >
            GitHub
            <Icon className="linkIcon" name="external" />
          </a>
          <a
            className="projectLink"
            href="https://github.com/GrigorievArtur/Springboot-Redis-DEMO#run"
            aria-label="Spring Boot Redis Demo setup guide"
          >
            Setup guide
            <Icon className="linkIcon" name="external" />
          </a>
        </ProjectCard>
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
