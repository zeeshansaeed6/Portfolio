import { useEffect } from "react";
import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";
import { projects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

// Project images come in a 480px and a 720px version; cards show them at
// about 400px wide (nearly full width on phones).
const PROJECT_IMAGE_SIZES = "(max-width: 600px) 90vw, 400px";
const projectSrcSet = (image: string) =>
  `${image.replace(/\.webp$/, "-480.webp")} 480w, ${image} 720w`;

const Work = () => {
  useEffect(() => {
    // Preload project images into browser memory cache for zero scroll latency
    projects.forEach((p) => {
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

      const getTranslateX = () => {
        const totalWidth = workFlex.scrollWidth;
        const trackWidth = workFlex.parentElement?.clientWidth ?? window.innerWidth;
        const extraOffset = window.innerWidth <= 1024 ? 40 : 80;
        return Math.max(0, totalWidth - trackWidth + extraOffset);
      };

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
            {projects.length < 10 ? `0${projects.length}` : projects.length} FEATURED PROJECTS
          </span>
        </div>
      </div>

      <div className="work-track-wrapper">
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-card" key={index}>
              <div className="work-card-top">
                <span className="work-card-num">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
                <span className="work-card-category">{project.category}</span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="work-card-link"
                    title={`View ${project.name}`}
                    data-cursor="disable"
                  >
                    <MdArrowOutward />
                  </a>
                )}
              </div>

              <div className="work-card-body">
                <h3 className="work-card-title">{project.name}</h3>
                <p className="work-card-desc">{project.description}</p>
                <div className="work-card-tags">
                  {project.tools.map((tool, tIdx) => (
                    <span className="work-tag" key={tIdx}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="work-card-media">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                  tabIndex={-1}
                >
                  <img
                    src={project.image}
                    srcSet={projectSrcSet(project.image)}
                    sizes={PROJECT_IMAGE_SIZES}
                    alt={project.name}
                    width="400"
                    height="175"
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
