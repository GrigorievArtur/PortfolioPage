import BackendProjects from "./BackendProjects";
import CoffeeProject from "./CoffeeProject";
import Games from "./Games";
import OptixProject from "./OptixProject";
import SimeProject from "./SimeProject";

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
          Browse backend demos, frontend work, automation projects, and games.
        </p>
        <nav className="projectCategories" aria-label="Project categories">
          <a className="projectLink" href="#backend">
            Backend
          </a>
          <a className="projectLink" href="#frontend">
            Frontend
          </a>
          <a className="projectLink" href="#automation">
            Automation
          </a>
          <a className="projectLink" href="#games">
            Games
          </a>
        </nav>
      </header>

      <BackendProjects />

      <section
        className="section"
        id="frontend"
        aria-labelledby="frontendTitle"
      >
        <h2 className="sectionTitle" id="frontendTitle">
          Frontend
        </h2>
        <div className="projectGrid">
          <CoffeeProject />
        </div>
      </section>

      <section
        className="section"
        id="automation"
        aria-labelledby="automationTitle"
      >
        <h2 className="sectionTitle" id="automationTitle">
          Automation
        </h2>
        <div className="projectGrid">
          <SimeProject />
          <OptixProject />
        </div>
      </section>

      <Games />
    </>
  );
}
