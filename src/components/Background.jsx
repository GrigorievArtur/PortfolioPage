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
          <p className="entryDate">Started in 2025</p>
          <p className="entryTitle">
            SIME and electronic gradebook administrator
          </p>
          <p className="entryDescription">
            Managed and maintained the education management system and
            electronic gradebook at the kindergarten in Dubăsarii Vechi. I also
            built Sime Pipeline to reduce manual transcription from scanned
            forms.
          </p>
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
          <p className="entryDescription">
            Programming and Testing of Information Systems
          </p>
        </div>
        <div className="entry">
          <h3 className="entryHeading">Certiport certifications</h3>
          <ul className="entryDescription entryList">
            <li>IT Specialist: Device Configuration and Management</li>
            <li>Java Programming</li>
            <li>Databases</li>
          </ul>
        </div>
        <div className="entry">
          <h3 className="entryHeading">Robotics</h3>
          <p className="entryDescription">
            Robotics club member. My team placed fourth nationally at the 2026
            FIRST Tech Challenge.
          </p>
        </div>
        <div className="entry">
          <h3 className="entryHeading">Languages</h3>
          <p className="entryDescription">
            Romanian is my native language. I have advanced English and Russian.
          </p>
        </div>
      </section>
    </>
  );
}
