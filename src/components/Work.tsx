import { useEffect } from "react";
import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";
import { FEATURED_COUNT, linkLabel, projects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

// Project images come in a 480px and a 720px version; cards show them at
// about 400px wide (nearly full width on phones).
const PROJECT_IMAGE_SIZES = "(max-width: 600px) 90vw, 400px";
const featured = projects.slice(0, FEATURED_COUNT);

const projectSrcSet = (image: string) =>
  `${image.replace(/\.webp$/, "-480.webp")} 480w, ${image} 720w`;

const Work = () => {
  useEffect(() => {
    // Preload project images into browser memory cache for zero scroll latency
    featured.forEach((p) => {
      const img = new Image();
      // Same candidates as the card <img>, so the preload fetches the size
      // the card will actually use.
      img.sizes = PROJECT_IMAGE_SIZES;
      img.srcset = projectSrcSet(p.image);
      img.src = p.image;
    });

    let cleanupTouch: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const workFlex = document.querySelector(".work-flex") as HTMLElement;
      if (!workFlex) return;

      // How far the rail has to travel for its last card to be fully in view.
      const getTranslateX = () =>
        Math.max(0, workFlex.offsetWidth - (workFlex.parentElement?.clientWidth ?? window.innerWidth));

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: 1,
          pin: true,
          id: "work",
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      // Horizontal touch swipe support for mobile
      let startX = 0;
      let startY = 0;

      const handleTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          const deltaX = startX - e.touches[0].clientX;
          const deltaY = startY - e.touches[0].clientY;
          if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 6) {
            window.scrollBy({ top: deltaX * 1.1, behavior: "auto" });
            startX = e.touches[0].clientX;
          }
        }
      };

      workFlex.addEventListener("touchstart", handleTouchStart, { passive: true });
      workFlex.addEventListener("touchmove", handleTouchMove, { passive: true });

      cleanupTouch = () => {
        workFlex.removeEventListener("touchstart", handleTouchStart);
        workFlex.removeEventListener("touchmove", handleTouchMove);
      };
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      clearTimeout(refreshTimer);
      if (cleanupTouch) cleanupTouch();
      ctx.revert();
    };
  }, []);

  return (
    <section className="work-section" id="work">
      <div className="work-header-wrap">
        <div className="work-header">
          <h2>
            My <span>Projects</span>
          </h2>
          <span className="work-header-count">
            {featured.length} here, {projects.length - featured.length} more below
          </span>
        </div>
      </div>

      <div className="work-track-wrapper">
        <div className="work-flex">
          {featured.map((project, index) => (
            <article className="work-card" key={project.name}>
              <div className="work-card-media">
                <img
                  src={project.image}
                  srcSet={projectSrcSet(project.image)}
                  sizes={PROJECT_IMAGE_SIZES}
                  alt=""
                  width="720"
                  height="401"
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
              <div className="work-card-body">
                <h3 className="work-card-title">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="disable">
                    {project.name}
                  </a>
                </h3>
                <p className="work-card-category">{project.category}</p>
                <p className="work-card-desc">{project.description}</p>
              </div>
              <p className="work-card-tools">{project.tools.join(", ")}</p>
              <span className="work-card-link" aria-hidden="true">
                {linkLabel(project.link)} <MdArrowOutward />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
