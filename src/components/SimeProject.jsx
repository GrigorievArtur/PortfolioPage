import simePreview from "../../assets/projects/sime.webp";
import ProjectCard from "./ProjectCard";

export default function SimeProject() {
  return (
    <ProjectCard
      id="sime"
      title="Sime Pipeline"
      blue
      closedSource
      articleHref="sime.html"
      image={simePreview}
      alt="Sime Pipeline shows a synthetic attendance PDF and its extracted table side by side"
      caption="Local app with a synthetic attendance sheet"
      description="A closed-source tool I built at my previous job to turn scanned school tables into structured data. I trained a custom EfficientNet model on cell images I labeled by hand and built an MCP server to work with the review tools."
      technologies={["Python", "FastAPI", "EfficientNet", "MCP"]}
    />
  );
}
