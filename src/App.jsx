import Home from "./components/Home";
import Projects from "./components/Projects";

export default function App() {
  const isProjectsPage = window.location.pathname.endsWith("projects.html");

  return (
    <main className="page" id="main">
      {isProjectsPage ? <Projects /> : <Home />}
    </main>
  );
}
