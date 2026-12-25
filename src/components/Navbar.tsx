import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { handleEmailClick } from "./utils/email";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "career", label: "Career" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const RESUME = "/Zeeshan_Resume.pdf";

/** Distance from the top of the page, ignoring the shifts scroll effects apply. */
const layoutTop = (section: HTMLElement) => {
  let top = 0;
  let element: HTMLElement | null = section;
  while (element) {
    top += element.offsetTop;
    element = element.offsetParent as HTMLElement | null;
  }
  return top;
};

const scrollToSection = (event: MouseEvent, id: string) => {
  event.preventDefault();
  const section = document.getElementById(id);
  if (!section) return;
  // The project rail is pinned while it scrolls, so its own position on the
  // page is only reliable through its ScrollTrigger.
  const pinStart = id === "work" ? ScrollTrigger.getById("work")?.start : undefined;
  const top = pinStart ?? layoutTop(section);
  if (window.innerWidth > 1024 && smoother) {
    smoother.scrollTo(top, true);
    return;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.innerWidth > 1024) {
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 0.8,
        speed: 1.0,
        effects: true,
        autoResize: true,
        ignoreMobileResize: true,
      });

      smoother.scrollTop(0);
      smoother.paused(true);
    }

    const onResize = () => {
      if (smoother) ScrollSmoother.refresh(true);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <>
      <header className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          ZEESHAN
        </a>
        <a
          href="mailto:saeedzeeshan2003@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
          onClick={(e) => handleEmailClick(e)}
          title="Email saeedzeeshan2003@gmail.com"
        >
          saeedzeeshan2003@gmail.com
        </a>
        <nav className="navbar-links" aria-label="Main">
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => scrollToSection(e, id)}>
                  <HoverLinks text={label.toUpperCase()} />
                </a>
              </li>
            ))}
            <li>
              <a href={RESUME} target="_blank" rel="noopener noreferrer">
                <HoverLinks text="RESUME" />
              </a>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          className="menu-button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        {/* Inside the header so keyboard focus moves from the button into it. */}
        <nav className="mobile-menu" id="mobile-menu" aria-label="Main" hidden={!menuOpen}>
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    setMenuOpen(false);
                    // Let the page become scrollable again first.
                    document.documentElement.classList.remove("menu-open");
                    scrollToSection(e, id);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={RESUME} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
          </ul>
          <p>
            <a href="https://github.com/zeeshansaeed6" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/zeeshan-saeed0609" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://leetcode.com/u/zeeshansaeed06/" target="_blank" rel="noopener noreferrer">LeetCode</a>
            <a href="mailto:saeedzeeshan2003@gmail.com" onClick={(e) => handleEmailClick(e)}>Email</a>
          </p>
        </nav>
      </header>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
