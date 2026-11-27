import coffeeScreenshot from "../../assets/projects/coffee.webp";
import Icon from "./Icon";
import ProjectCard from "./ProjectCard";

export default function CoffeeProject() {
  return (
    <ProjectCard
      id="coffee"
      title="Good Days Coffee"
      image={coffeeScreenshot}
      alt="Good Days Coffee shop page showing roast filters, coffee photos, and prices"
      caption="Coffee catalog in the running React app"
      description="A coffee shop site with a catalog you can filter by roast, configurable bag sizes and grinds, and a shopping bag that survives a reload. Checkout and reservations are demos. No orders or bookings are sent."
      technologies={["React", "Vite", "CSS"]}
    >
      <a
        className="projectLink projectLinkPrimary"
        href="https://grigorievartur.github.io/CoffeeShop-Portfolio/"
        aria-label="Good Days Coffee live demo"
      >
        Live demo
        <Icon className="linkIcon" name="external" />
      </a>
      <a
        className="projectLink"
        href="https://github.com/GrigorievArtur/CoffeeShop-Portfolio"
        aria-label="Good Days Coffee on GitHub"
      >
        GitHub
        <Icon className="linkIcon" name="external" />
      </a>
    </ProjectCard>
  );
}
