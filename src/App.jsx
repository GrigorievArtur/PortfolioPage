import { useEffect } from "react";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Sime from "./components/Sime";

export default function App() {
  const path = window.location.pathname;
  let Page = Home;

  if (path.endsWith("projects.html")) Page = Projects;
  if (path.endsWith("sime.html")) Page = Sime;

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
