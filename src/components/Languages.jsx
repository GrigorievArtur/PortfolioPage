import Icon from "./Icon";

function Language({ name, level, rating }) {
  return (
    <li className="languageRow">
      <div>
        <span className="languageName">{name}</span>
        <span className="languageLevel">{level}</span>
      </div>
      <span
        className="languageStars"
        role="img"
        aria-label={rating + " out of 5 stars"}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Icon
            key={star}
            name="star"
            className={
              star <= rating
                ? "languageStar languageStarFilled"
                : "languageStar"
            }
          />
        ))}
      </span>
    </li>
  );
}

export default function Languages() {
  return (
    <section className="languagePanel" aria-labelledby="languagesTitle">
      <h2 id="languagesTitle">Languages</h2>
      <ul className="languageList" role="list">
        <Language name="Romanian" level="Native" rating={5} />
        <Language name="English" level="Advanced" rating={4} />
        <Language name="Russian" level="Advanced" rating={4} />
      </ul>
    </section>
  );
}
