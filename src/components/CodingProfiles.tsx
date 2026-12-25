import { useEffect, useRef, type ComponentType } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { SiHackerearth, SiHackerrank, SiLeetcode } from "react-icons/si";
import {
  badges,
  codingStats,
  otherProfiles,
  platforms,
  type PlatformId,
} from "../data/codingProfiles";
import "./styles/CodingProfiles.css";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const platformLogos: Record<PlatformId, ComponentType> = {
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
  hackerearth: SiHackerearth,
};

const format = (value: number) => value.toLocaleString("en-US");

/** Counts up to `value` the first time it scrolls into view. */
const CountUp = ({ value, prefix = "" }: { value: number; prefix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    let frame = 0;
    element.textContent = `${prefix}0`;
    const run = () => {
      const start = performance.now();
      const duration = 1500;
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${prefix}${format(Math.round(value * eased))}`;
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, prefix]);
  return (
    <span ref={ref}>
      {prefix}
      {format(value)}
    </span>
  );
};

const CodingProfiles = () => {
  const totalSolved = platforms.reduce((sum, platform) => sum + platform.solved, 0);
  const platformNames = platforms.map((platform) => platform.name);
  return (
    <div className="coding-section section-container" id="coding">
      <div className="coding-container">
        <h2>
          <CountUp value={totalSolved} /> problems solved
        </h2>
        <p className="coding-intro">
          Across {platformNames.slice(0, -1).join(", ")} and {platformNames[platformNames.length - 1]}, on{" "}
          {codingStats.activeDays} active days, with a best streak of {codingStats.bestStreakDays} days in a row. Ranked{" "}
          {format(codingStats.codolioRank)} worldwide on Codolio.
        </p>

        <div className="platform-grid">
          {platforms.map((platform) => {
            const Logo = platformLogos[platform.id];
            const splitTotal = platform.split?.reduce((sum, part) => sum + part.value, 0) ?? 0;
            return (
              <article
                className={`platform platform--${platform.id}`}
                key={platform.id}
              >
                <header className="platform-header">
                  <span className="platform-logo" aria-hidden="true">
                    <Logo />
                  </span>
                  <div>
                    <h3>{platform.name}</h3>
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="platform-handle"
                      data-cursor="disable"
                      aria-label={`${platform.name} profile, ${platform.handle}, opens in a new tab`}
                    >
                      @{platform.handle}
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  </div>
                </header>

                <p className="platform-number">
                  <CountUp value={platform.solved} />
                </p>
                <p className="platform-caption">{platform.caption}</p>

                {platform.split && (
                  <div className="platform-split">
                    <div
                      className="split-bar"
                      role="img"
                      aria-label={platform.split.map((part) => `${part.label} ${part.value}`).join(", ")}
                    >
                      {platform.split.map((part) => (
                        <span
                          key={part.label}
                          className={`split-segment split-segment--${part.tone}`}
                          style={{ width: `${(part.value / splitTotal) * 100}%` }}
                        />
                      ))}
                    </div>
                    <ul className="split-legend">
                      {platform.split.map((part) => (
                        <li key={part.label}>
                          <i className={`split-dot split-dot--${part.tone}`} aria-hidden="true" />
                          {part.label} <b>{part.value}</b>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <h3 className="badges-title">{badges.length} badges</h3>
        <ul className="badge-grid">
          {badges.map((badge) => {
            const platformName = platforms.find((platform) => platform.id === badge.platform)?.name ?? "";
            return (
              <li
                className={`badge badge--${badge.platform}`}
                key={`${badge.platform}-${badge.name}`}
              >
                <img
                  className="badge-art"
                  src={badge.image}
                  alt={`${platformName} ${badge.name} badge${badge.stars ? `, ${badge.stars} stars` : ""}`}
                  width={104}
                  height={104}
                  loading="lazy"
                  decoding="async"
                />
                <h4>{badge.name}</h4>
                <p className="badge-meta">{platformName}</p>
              </li>
            );
          })}
        </ul>

        <p className="coding-footnote">
          Snapshot from {codingStats.snapshot}. See the live profiles:{" "}
          {otherProfiles.map((profile, index) => (
            <span key={profile.name}>
              {index > 0 ? ", " : ""}
              <a href={profile.url} target="_blank" rel="noopener noreferrer" data-cursor="disable">
                {profile.name}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </div>
  );
};

export default CodingProfiles;
