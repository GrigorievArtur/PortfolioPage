import portrait from "../../assets/photos/artur.webp";
import Icon from "./Icon";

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
          <p className="profileRole">Full Stack Developer</p>
        </div>
      </div>
      <p className="profileBio">
        I’m a web developer based in Moldova. I build full stack applications
        with React, Spring Boot and other tools.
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
    </header>
  );
}
