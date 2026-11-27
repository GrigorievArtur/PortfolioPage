import detectedFace from "../../assets/projects/optixDetection.webp";
import faceClusters from "../../assets/projects/optixClusters.webp";
import segmentedHair from "../../assets/projects/optixHair.webp";
import OptixResult from "./OptixResult";

const clusters = [
  ["#ad7a61", 29],
  ["#d6a38b", 28],
  ["#7d5540", 17],
  ["#ecd8c3", 15],
  ["#402b1d", 10.9],
];

function OptixStep({ id, title, children, figure }) {
  return (
    <section className="optixStep" aria-labelledby={id}>
      <div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      {figure}
    </section>
  );
}

function ClusterStrip() {
  return (
    <ul
      className="optixClusterStrip"
      aria-label="Share of pixels in each color cluster"
      role="list"
    >
      {clusters.map(([color, percent]) => (
        <li key={color} aria-label={`${color}: ${percent}%`}>
          <span style={{ backgroundColor: color }} aria-hidden="true" />
          {percent}%
        </li>
      ))}
    </ul>
  );
}

export default function Optix() {
  return (
    <>
      <nav className="navbar projectIndexNav" aria-label="Portfolio">
        <a className="navLink" href="index.html">
          Back to portfolio
        </a>
        <a className="navLink" href="projects.html#automation">
          Back to automation projects
        </a>
      </nav>

      <article className="projectIndex caseStudy" aria-labelledby="optixTitle">
        <header>
          <p className="caseStudyTag">Closed source</p>
          <h1 id="optixTitle">Optix Eyewear Palette Matcher</h1>
          <p className="projectIndexIntro">
            I built this closed-source matcher as a freelance project for Optix.
            The idea was to take a portrait and suggest a few frame colors.
            Here’s what the matcher sees in one photo.
          </p>
        </header>

        <div className="caseStudyBody optixCaseBody">
          <OptixStep
            id="optixDetection"
            title="Find the face"
            figure={
              <figure className="optixPlate optixPortraitPlate">
                <img
                  src={detectedFace}
                  width="732"
                  height="732"
                  alt="A portrait with a solid box around the face and a larger dashed box that includes the hair"
                />
                <figcaption>
                  <strong>Solid:</strong> face crop. <strong>Dashed:</strong>{" "}
                  input crop for hair segmentation.
                </figcaption>
              </figure>
            }
          >
            <p>
              An OpenCV Haar cascade locates the face in a grayscale copy of the
              photo. The same box defines two crops: a tight one for face color
              and a larger one, twice as wide and tall, to include the hair.
            </p>
          </OptixStep>

          <OptixStep
            id="optixFaceColor"
            title="Reduce the face crop to five colors"
            figure={
              <figure className="optixPlate">
                <img
                  src={faceClusters}
                  width="1000"
                  height="492"
                  loading="lazy"
                  alt="The original face crop next to the same pixels reduced to five colors"
                />
                <figcaption className="optixCompareLabels">
                  <span>Original crop</span>
                  <span>Five-color reconstruction</span>
                </figcaption>
                <ClusterStrip />
              </figure>
            }
          >
            <p>
              K-means groups the crop’s RGB pixels. The five colors on the right
              are the cluster centers. Weighting each center by its share of
              pixels gives{" "}
              <strong>
                <code>#ae856f</code>
              </strong>{" "}
              for this photo.
            </p>
            <p className="optixFigureNote">
              This is an average of the face crop, not a skin-only mask. The
              matcher does not detect or score iris color.
            </p>
          </OptixStep>

          <OptixStep
            id="optixHairColor"
            title="Keep only the hair pixels"
            figure={
              <figure className="optixPlate">
                <img
                  src={segmentedHair}
                  width="1000"
                  height="492"
                  loading="lazy"
                  alt="Green overlay on the predicted hair area beside the original pixels selected by that mask"
                />
                <figcaption className="optixCompareLabels">
                  <span>Mask overlay</span>
                  <span>Pixels used for the average</span>
                </figcaption>
              </figure>
            }
          >
            <p>
              OpenCV DNN runs an ONNX model on the larger crop at 512 × 512. A
              threshold of 0.5 on its hair channel sets which pixels count. The
              green overlay shows the selection; averaging the original pixels
              in it gives{" "}
              <strong>
                <code>#4b3a30</code>
              </strong>
              .
            </p>
          </OptixStep>

          <OptixResult />

          <section>
            <h2>Designed for AWS Lambda</h2>
            <p>
              The Python service was designed as a container-based Lambda
              function packaged with AWS SAM. An image URL or Base64 image went
              in, and the response contained the two sampled colors and the
              three closest palettes. The client’s code and model files aren’t
              included here.
            </p>
          </section>
          <p className="optixFigureNote">
            Reference photograph: iStock, image 1484631693.
          </p>
        </div>
      </article>
    </>
  );
}
