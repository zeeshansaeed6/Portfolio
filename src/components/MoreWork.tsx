import { MdArrowOutward } from "react-icons/md";
import { FEATURED_COUNT, linkLabel, projects } from "../data/projects";
import "./styles/MoreWork.css";

const MoreWork = () => (
  <section className="more-work section-container" aria-labelledby="more-work-title">
    <h2 id="more-work-title">More projects</h2>
    <ul>
      {projects.slice(FEATURED_COUNT).map((project) => (
        <li key={project.name}>
          <img
            src={project.image.replace(/\.webp$/, "-480.webp")}
            alt=""
            width="480"
            height="267"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3>
              <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="disable">
                {project.name}
              </a>
            </h3>
            <p>{project.description}</p>
            <span className="more-work-link" aria-hidden="true">
              {linkLabel(project.link)} <MdArrowOutward />
            </span>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default MoreWork;
