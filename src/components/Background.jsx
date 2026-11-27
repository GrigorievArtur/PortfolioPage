export default function Background() {
  return (
    <>
      <section
        className="section experienceSection"
        id="experience"
        aria-labelledby="experienceTitle"
      >
        <h2 className="sectionTitle" id="experienceTitle">
          Work Experience
        </h2>
        <div className="entry">
          <p className="entryDate">2025 to present</p>
          <p className="entryTitle">Public kindergarten</p>
          <p className="entryDescription">Automating IT processes.</p>
        </div>
      </section>
      <section
        className="section educationSection"
        id="education"
        aria-labelledby="educationTitle"
      >
        <h2 className="sectionTitle" id="educationTitle">
          Education
        </h2>
        <div className="entry">
          <p className="entryDate">2023 to present</p>
          <p className="entryTitle">
            College of the Technical University of Moldova
          </p>
        </div>
      </section>
    </>
  );
}
