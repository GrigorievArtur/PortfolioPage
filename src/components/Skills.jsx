import Icon from "./Icon";

function Skill({ icon, children }) {
  return (
    <li className="skill">
      <Icon className="skillLogo" name={icon} />
      <span>{children}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <section
      className="section skillsSection"
      id="skills"
      aria-labelledby="skillsTitle"
    >
      <h2 className="sectionTitle" id="skillsTitle">
        Skills
      </h2>
      <ul className="skills" role="list">
        <Skill icon="spring">Spring Boot</Skill>
        <Skill icon="react">React</Skill>
        <Skill icon="node">Node.js</Skill>
        <Skill icon="dotnet">.NET</Skill>
        <Skill icon="postgres">PostgreSQL</Skill>
        <Skill icon="mongo">MongoDB</Skill>
        <Skill icon="supabase">Supabase</Skill>
        <Skill icon="prisma">Prisma</Skill>
        <Skill icon="aws">AWS</Skill>
      </ul>
    </section>
  );
}
