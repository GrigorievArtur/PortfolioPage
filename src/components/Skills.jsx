function SkillGroup({ title, skills }) {
  return (
    <div className="skillGroup">
      <h3>{title}</h3>
      <ul className="skillList" role="list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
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
      <div className="skills">
        <SkillGroup
          title="AI and automation"
          skills={["Python", "Model training", "AI agents", "MCP", "ComfyUI"]}
        />
        <SkillGroup
          title="Web development"
          skills={["Java", "Spring Boot", "C#", ".NET", "React"]}
        />
        <SkillGroup
          title="Databases"
          skills={["MySQL", "PostgreSQL", "MongoDB"]}
        />
        <SkillGroup
          title="Games and art"
          skills={[
            "Game development",
            "Game design",
            "Godot",
            "GDevelop",
            "Digital art tools",
          ]}
        />
      </div>
    </section>
  );
}
