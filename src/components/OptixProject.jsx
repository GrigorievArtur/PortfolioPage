import optixPreview from "../../assets/projects/optix.webp";
import ProjectCard from "./ProjectCard";

export default function OptixProject() {
  return (
    <ProjectCard
      id="optix"
      title="Optix Eyewear Palette Matcher"
      closedSource
      articleHref="optix.html"
      image={optixPreview}
      alt="Three images show face detection, color clustering, and hair segmentation beside six eyewear swatches"
      caption="Face detection, hair segmentation, and the resulting frame colors"
      description="A freelance project for Optix that recommends glasses frame colors from face and hair samples. I used a perceptual color distance to rank the matches and designed the service for AWS Lambda."
      technologies={["Python", "OpenCV", "ONNX", "AWS Lambda"]}
    />
  );
}
