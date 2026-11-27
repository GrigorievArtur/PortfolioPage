import Profile from "./Profile";
import Skills from "./Skills";
import FeaturedProjects from "./FeaturedProjects";
import Background from "./Background";

export default function Home() {
  return (
    <>
      <a className="skipLink" href="#projects">
        Skip to projects
      </a>
      <nav className="navbar" aria-label="Sections">
        <a className="navLink" href="#skills">
          Skills
        </a>
        <a className="navLink" href="#projects">
          Projects
        </a>
        <a className="navLink" href="#experience">
          Experience
        </a>
        <a className="navLink" href="#education">
          Education
        </a>
      </nav>
      <Profile />
      <Skills />
      <FeaturedProjects />
      <Background />
    </>
  );
}
