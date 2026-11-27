import ecommerceScreenshot from "../../assets/projects/ecommerce.webp";
import authScreenshot from "../../assets/projects/auth.webp";
import redisScreenshot from "../../assets/projects/redis.webp";
import Games from "./Games";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <>
      <nav className="navbar projectIndexNav" aria-label="Portfolio">
        <a className="navLink" href="index.html#projects">
          Back to portfolio
        </a>
        <a className="navLink" href="https://github.com/GrigorievArtur">
          GitHub profile
        </a>
      </nav>
      <header className="projectIndex">
        <h1>More projects</h1>
        <p className="projectIndexIntro">
          Play my published games or explore the source for my backend demos.
        </p>
      </header>

      <Games />

      <section className="section" aria-labelledby="backendTitle">
        <h2 className="sectionTitle" id="backendTitle">
          Backend projects
        </h2>
        <div className="projectGrid">
          <ProjectCard
            id="redis"
            title="Spring Boot Redis Demo"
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

          <ProjectCard
            id="ecommerce"
            title="Ecommerce Demo"
            image={ecommerceScreenshot}
            alt="ProductAPI.java source showing the filtered and paginated product listing endpoint"
            caption="Source excerpt: ProductAPI.java"
            description="A store backend with a filterable, paginated product catalog. The cart API lets shoppers add items, reduce quantities, and remove items. The project also has separate admin endpoints for managing products."
            technologies={["Java", "Spring Boot", "MySQL", "OpenAPI"]}
          >
            <a
              className="projectLink"
              href="https://github.com/GrigorievArtur/Ecommerce-demo"
              aria-label="Ecommerce Demo on GitHub"
            >
              GitHub
              <Icon className="linkIcon" name="external" />
            </a>
            <a
              className="projectLink"
              href="https://github.com/GrigorievArtur/Ecommerce-demo/blob/3bcf1d2b53f95fb77236cf7f60ebdca44a1db02d/src/main/java/com/example/ecommercedemo/api/products/ProductAPI.java#L14-L25"
              aria-label="Read the Ecommerce Demo product API source"
            >
              Product API source
              <Icon className="linkIcon" name="external" />
            </a>
          </ProjectCard>

          <ProjectCard
            id="auth"
            title="Auth Demo"
            blue
            image={authScreenshot}
            alt="AuthAPI.java source showing the login and registration routes and their JWT responses"
            caption="Source excerpt: AuthAPI.java"
            description="A standalone backend that stores user accounts in MySQL and issues JWTs at registration and login. Spring Security checks those tokens before allowing requests to protected routes."
            technologies={[
              "Java",
              "Spring Boot",
              "Spring Security",
              "JWT",
              "MySQL",
            ]}
          >
            <a
              className="projectLink"
              href="https://github.com/GrigorievArtur/Auth-demo"
              aria-label="Auth Demo on GitHub"
            >
              GitHub
              <Icon className="linkIcon" name="external" />
            </a>
            <a
              className="projectLink"
              href="https://github.com/GrigorievArtur/Auth-demo/blob/5d9b1f9eab91a897f1738c97fb556012bbee835f/src/main/java/com/example/authdemo/api/AuthAPI.java#L11-L27"
              aria-label="Read the Auth Demo authentication API source"
            >
              Auth API source
              <Icon className="linkIcon" name="external" />
            </a>
          </ProjectCard>
        </div>
      </section>
    </>
  );
}
