import { Link, Navigate, useLocation } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { SNOWFLAKES } from "@/lib/snowflakes";

const QUICK_LINKS = [
  { to: "/services", key: "nav.services" },
  { to: "/sermons", key: "nav.sermons" },
  { to: "/contact", key: "nav.contact" },
] as const;

/** Full-screen 404 screen shown for unknown URLs and missing resources. */
export function NotFoundPage() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { t } = useI18n();

  // Some crawlers and old bookmarks ask for /index — send them to the homepage.
  if (pathname === "/index") {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="notfound">
      <div className="hero-snow" aria-hidden="true">
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            style={
              {
                "--x": flake.left,
                "--s": flake.size,
                "--d": flake.duration,
                "--delay": flake.delay,
                "--sway": flake.sway,
                "--o": flake.opacity,
                "--b": flake.blur,
              } as React.CSSProperties
            }
          >
            <svg className="snowflake-icon" viewBox="0 0 32 32" fill="none">
              <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <path
                    key={angle}
                    d="M16 16V3M16 8l-3-3M16 8l3-3M16 12l-2-2M16 12l2-2"
                    transform={`rotate(${angle} 16 16)`}
                  />
                ))}
              </g>
            </svg>
          </span>
        ))}
      </div>

      <div className="notfound-card">
        <p className="notfound-code">404</p>
        <h1 className="notfound-title">{t("ui.notFound")}</h1>
        <p className="notfound-desc">{t("ui.notFoundDesc")}</p>

        <div className="notfound-actions">
          <Link to="/" className="btn btn-primary">
            {t("ui.home")}
          </Link>
        </div>

        <p className="notfound-hint">{t("ui.notFoundHelp")}</p>
        <div className="notfound-links">
          {QUICK_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="notfound-link">
              {t(l.key)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
