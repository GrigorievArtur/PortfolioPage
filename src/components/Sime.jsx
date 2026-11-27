import simePreview from "../../assets/projects/sime.svg";

const workflowExample = [
  "for cell in table:",
  "    crop = crop_cell(page, cell)",
  "    mark = model.predict(crop)",
  "    review.add(cell, crop, mark)",
  "",
  "verified = review_against_source(review)",
  "export_csv(verified)",
].join("\n");

export default function Sime() {
  return (
    <>
      <nav className="navbar projectIndexNav" aria-label="Portfolio">
        <a className="navLink" href="index.html#projects">
          Back to featured projects
        </a>
        <a className="navLink" href="projects.html">
          More projects
        </a>
      </nav>

      <article
        className="projectIndex caseStudy"
        aria-labelledby="simeCaseTitle"
      >
        <header>
          <h1 id="simeCaseTitle">Sime Pipeline</h1>
          <p className="projectIndexIntro">
            Turning scanned attendance and assessment tables into data that
            people can check against the original document.
          </p>
        </header>

        <figure className="projectPreview caseStudyPreview">
          <img
            src={simePreview}
            alt="A fictional attendance sheet with a grid aligned over the source. A review table highlights cell B2 and shows its magnified crop beside the prediction."
            width="1440"
            height="900"
            decoding="async"
          />
          <figcaption>
            Interface illustration with fictional sample data. This is not a
            production screenshot.
          </figcaption>
        </figure>

        <div className="caseStudyBody">
          <section>
            <h2>The problem</h2>
            <p>
              Attendance and assessment sheets can arrive as scanned PDFs. A
              scan preserves how the page looks, but not its rows, columns, or
              marks as structured data. I built Sime Pipeline at my previous job
              to reduce retyping without treating the model as the final
              authority.
            </p>
          </section>

          <section>
            <h2>How it works</h2>
            <ol className="caseStudySteps">
              <li>
                <h3>Align the table</h3>
                <p>
                  Open the PDF, select a page, and line up a grid with the
                  table. The grid gives each cell a row and column and
                  determines where to crop the original scan.
                </p>
              </li>
              <li>
                <h3>Classify each crop</h3>
                <p>
                  I labeled cell images by hand and used those examples to train
                  my own image classification model. It predicts the kind of
                  mark in a crop, including whether the cell is blank. This is a
                  task about marks in cells, not reading an entire document.
                </p>
              </li>
              <li>
                <h3>Review against the scan</h3>
                <p>
                  The review table keeps each prediction tied to its source
                  crop. An operator can compare them, correct misread marks, and
                  check that names and cell values are matched to the right rows
                  or columns before exporting.
                </p>
              </li>
              <li>
                <h3>Save and export</h3>
                <p>
                  The editable project can be saved and reopened for another
                  review. Once the results are verified, they can be exported as
                  CSV.
                </p>
              </li>
            </ol>
          </section>

          <section>
            <h2>From scan to CSV</h2>
            <p>
              This pseudocode shows the workflow. It is not code from the
              application.
            </p>
            <pre>
              <code>{workflowExample}</code>
            </pre>
          </section>

          <section className="caseStudyNote">
            <h2>Project availability</h2>
            <p>
              Sime Pipeline is closed source software from my previous job. The
              source code, trained model, labeling data, and real records are
              not published here.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
