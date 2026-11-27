import portrait from "../../assets/photos/artur.webp";
import Icon from "./Icon";
import Languages from "./Languages";

export default function Profile() {
  return (
    <header className="profile">
      <div className="profileId">
        <figure className="profilePortrait">
          <img
            className="profilePhoto"
            src={portrait}
            width="400"
            height="400"
            alt="Artur Grigoriev"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
        <div>
          <h1 className="profileName">Artur Grigoriev</h1>
          <p className="profileRole">Software Development and AI Automation</p>
        </div>
      </div>
      <p className="profileBio">
        I’m 18 and studying programming and software testing in Chișinău,
        Moldova. I build Python automation tools and web apps with React and
        Spring Boot. I also make games in Godot, design gameplay, and use
        digital art tools to prototype visuals.
      </p>
      <div className="contacts">
        <a
          className="contact contactPrimary"
          href="mailto:GrigorievArtur@proton.me"
        >
          <Icon className="contactIcon" name="email" />
          Email
          <Icon className="contactExternal" name="external" />
        </a>
        <a
          className="contact"
          href="https://github.com/GrigorievArtur"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon className="contactIcon" name="github" />
          GitHub
          <Icon className="contactExternal" name="external" />
        </a>
        <a
          className="contact"
          href="https://www.linkedin.com/feed/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon className="contactIcon" name="linkedin" />
          LinkedIn
          <Icon className="contactExternal" name="external" />
        </a>
      </div>
      <Languages />
    </header>
  );
}
