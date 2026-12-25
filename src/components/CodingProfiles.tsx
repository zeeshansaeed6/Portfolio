import { useEffect, useRef, type ComponentType } from "react";
import {
  FaArrowUpRightFromSquare,
  FaCrown,
  FaDatabase,
  FaFire,
  FaJs,
  FaPuzzlePiece,
  FaPython,
  FaReact,
  FaStar,
} from "react-icons/fa6";
import { SiC, SiHackerearth, SiHackerrank, SiLeetcode } from "react-icons/si";
import { TbBinaryTree, TbSortAscending } from "react-icons/tb";
import {
  badges,
  codingStats,
  otherProfiles,
  platforms,
  type BadgeIcon,
  type PlatformId,
} from "../data/codingProfiles";
import "./styles/CodingProfiles.css";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const badgeIcons: Record<BadgeIcon, ComponentType> = {
  puzzle: FaPuzzlePiece,
  python: FaPython,
  database: FaDatabase,
  react: FaReact,
  tree: TbBinaryTree,
  algorithm: TbSortAscending,
  c: SiC,
  javascript: FaJs,
  crown: FaCrown,
  fire: FaFire,
};

const platformLogos: Record<PlatformId, ComponentType> = {
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
  hackerearth: SiHackerearth,
};

const format = (value: number) => value.toLocaleString("en-US");

/** Adds `is-visible` to the element the first time it scrolls into view. */
const useReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
};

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

const Stars = ({ count, label }: { count: number; label: string }) => (
  <span className="badge-stars" role="img" aria-label={`${count} stars, ${label}`}>
    {Array.from({ length: count }, (_, index) => (
      <FaStar key={index} aria-hidden="true" />
    ))}
  </span>
);

const CodingProfiles = () => {
  const statsRef = useReveal<HTMLDivElement>();
  const platformsRef = useReveal<HTMLDivElement>();
  const badgesRef = useReveal<HTMLUListElement>();

  const totalSolved = platforms.reduce((sum, platform) => sum + platform.solved, 0);
  const platformNames = platforms.map((platform) => platform.name);
  const stats = [
    { value: totalSolved, label: "Problems solved", note: platformNames.join(", ") },
    { value: badges.length, label: "Badges earned", note: "Skill, language and level badges" },
    { value: codingStats.bestStreakDays, label: "Day best streak", note: `${codingStats.activeDays} active days` },
    { value: codingStats.codolioRank, prefix: "#", label: "Codolio global rank", note: "Ranked by C Score" },
  ];

  return (
    <div className="coding-section section-container" id="coding">
      <div className="coding-container">
        <h2>
          Problem Solving <span>&</span>
          <br /> Badges
        </h2>
        <p className="coding-intro">
          {format(totalSolved)} problems solved across {platformNames.slice(0, -1).join(", ")} and{" "}
          {platformNames[platformNames.length - 1]}, and {badges.length} badges earned along the way.
        </p>

        <div className="coding-stats" ref={statsRef}>
          {stats.map((stat, index) => (
            <div className="coding-stat reveal-item" style={{ "--i": index } as React.CSSProperties} key={stat.label}>
              <strong className="coding-stat-value">
                <CountUp value={stat.value} prefix={stat.prefix} />
              </strong>
              <span className="coding-stat-label">{stat.label}</span>
              <span className="coding-stat-note">{stat.note}</span>
            </div>
          ))}
        </div>

        <div className="platform-grid" ref={platformsRef}>
          {platforms.map((platform, index) => {
            const Logo = platformLogos[platform.id];
            const splitTotal = platform.split?.reduce((sum, part) => sum + part.value, 0) ?? 0;
            return (
              <article
                className={`platform platform--${platform.id} reveal-item`}
                style={{ "--i": index } as React.CSSProperties}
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

                <ul className="platform-highlights">
                  {platform.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <h3 className="badges-title">Badges</h3>
        <ul className="badge-grid" ref={badgesRef}>
          {badges.map((badge, index) => {
            const Icon = badgeIcons[badge.icon];
            const platformName = platforms.find((platform) => platform.id === badge.platform)?.name ?? "";
            return (
              <li
                className={`badge badge--${badge.platform} reveal-item`}
                style={{ "--i": index } as React.CSSProperties}
                key={`${badge.platform}-${badge.name}`}
              >
                <div className="badge-emblem" aria-hidden="true">
                  <span className="badge-glyph">
                    <Icon />
                  </span>
                </div>
                <h4>{badge.name}</h4>
                {badge.stars ? <Stars count={badge.stars} label={`${platformName} ${badge.name}`} /> : null}
                <p className="badge-meta">
                  {platformName}
                  {badge.earned ? ` · ${badge.earned}` : ""}
                </p>
                <p className="badge-kind">{badge.kind}</p>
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
