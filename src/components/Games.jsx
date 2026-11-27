import after from "../../assets/projects/after.webp";
import vasea from "../../assets/projects/vasea.webp";
import tetris from "../../assets/projects/tetris.webp";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

function PlayLink({ href, title }) {
  return (
    <a
      className="projectLink projectLinkPrimary"
      href={href}
      aria-label={"Play " + title + " on itch.io"}
    >
      Play on itch.io
      <Icon className="linkIcon" name="external" />
    </a>
  );
}

export default function Games() {
  return (
    <section className="section" id="games" aria-labelledby="gamesTitle">
      <h2 className="sectionTitle" id="gamesTitle">
        Games
      </h2>
      <div className="projectGrid">
        <ProjectCard
          id="after"
          title="After A."
          image={after}
          alt="A small character in a dim corridor of the abandoned laboratory"
          caption="Gameplay still"
          description="A short puzzle adventure in an abandoned lab under quarantine. Explore quiet corridors and interact with objects to piece together what happened. Pixel art by Coffee and sound by Key."
          technologies={["Godot"]}
        >
          <PlayLink href="https://drwine.itch.io/after-a" title="After A." />
        </ProjectCard>

        <ProjectCard
          id="vasea"
          title="Run Vasea Run"
          blue
          image={vasea}
          alt="A character jumping past flames and debris inside the house"
          caption="Gameplay screenshot"
          description="A 2D parkour platformer about escaping a burning house in 60 seconds. The level asks you to time jumps and slides under pressure. Audio by Vasya_Pupkin228."
          technologies={["Godot"]}
        >
          <PlayLink
            href="https://drwine.itch.io/run-vasea-run"
            title="Run Vasea Run"
          />
        </ProjectCard>

        <ProjectCard
          id="tetris"
          title="Survive Tetris"
          image={tetris}
          alt="The player climbing among stacks of brightly colored falling blocks"
          caption="Gameplay screenshot"
          description="An arcade platformer where falling Tetris blocks become both hazards and platforms. Dodge red blocks and climb as high as you can as the field changes."
          technologies={["GDevelop"]}
        >
          <PlayLink
            href="https://drwine.itch.io/survive-tetris"
            title="Survive Tetris"
          />
        </ProjectCard>
      </div>
    </section>
  );
}
