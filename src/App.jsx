import { useEffect } from "react";
import Home from "./components/Home";
import Optix from "./components/Optix";
import Projects from "./components/Projects";
import Sime from "./components/Sime";

export default function App() {
  const path = window.location.pathname;
  let Page = Home;

  if (path.endsWith("projects.html")) Page = Projects;
  if (path.endsWith("sime.html")) Page = Sime;
  if (path.endsWith("optix.html")) Page = Optix;

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <main className="page" id="main">
      <Page />
    </main>
  );
}
