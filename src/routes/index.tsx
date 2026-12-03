import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";
import { loadContent } from "@/lib/site-content";
import { FRAUENKIRCHE_POSTER_URL, selectFrauenkircheBackground } from "@/lib/hero-media";
import { SNOWFLAKES } from "@/lib/snowflakes";

// A touch faster than native so the background feels alive without rushing.
const HERO_VIDEO_RATE = 1.2;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "FECG Dresden — Евангельская церковь, богослужения Вс 10:00" },
      { name: "description", content: "Русскоязычная евангельская церковь в Дрездене. Воскресные богослужения в 10:00. Altenberger Str. 87, 01279 Dresden." },
      { property: "og:title", content: "FECG Dresden — Евангельская церковь, богослужения Вс 10:00" },
      { property: "og:description", content: "Русскоязычная евангельская церковь в Дрездене. Воскресные богослужения в 10:00. Altenberger Str. 87, 01279 Dresden." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: FRAUENKIRCHE_POSTER_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: FRAUENKIRCHE_POSTER_URL },
    ],
  }),
});

function Index() {
  const { t } = useI18n();
  const [heroMedia, setHeroMedia] = useState(() => selectFrauenkircheBackground([]));

  useEffect(() => {
    let alive = true;
    loadContent().then((content) => {
      if (!alive) return;
      setHeroMedia(selectFrauenkircheBackground(content.assets));
    }).catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <header
      className="hero"
      id="start"
      role="banner"
      aria-label={t("hero.imgAlt")}
    >
      <img className="hero-poster" src={heroMedia.image} alt="" aria-hidden="true" />
      {heroMedia.video && (
        <video
          key={heroMedia.video}
          className="hero-video"
          src={heroMedia.video}
          poster={heroMedia.image}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = HERO_VIDEO_RATE;
          }}
          ref={(el) => {
            if (!el) return;
            el.playbackRate = HERO_VIDEO_RATE;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.pause();
          }}
        />
      )}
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
      <div className="hero-card">
        <p className="hero-eyebrow">{t("hero.eyebrow")}</p>
        <h1 className="hero-title">{t("hero.h1")}</h1>
        <h2 className="hero-subtitle">{t("hero.h2")}</h2>
        <p className="hero-desc">{t("hero.desc")}</p>
        <p className="hero-address">{t("hero.address")}</p>

        <div className="hero-schedule" aria-label={t("hero.schedule")}>
          <div className="hs-card">
            <div className="hs-day">{t("hero.wed")}</div>
            <div className="hs-time">18:00</div>
            <div className="hs-name">{t("hero.prayer")}</div>
          </div>
          <div className="hs-card">
            <div className="hs-day">{t("hero.fri")}</div>
            <div className="hs-time">18:00</div>
            <div className="hs-name">{t("hero.bible")}</div>
          </div>
          <div className="hs-card">
            <div className="hs-day">{t("hero.sat")}</div>
            <div className="hs-time">13:30</div>
            <div className="hs-name">{t("hero.youth")}</div>
            <span className="hs-badge-gray">{t("hero.byArr")}</span>
          </div>
          <div className="hs-card hs-card-accent">
            <div className="hs-day">{t("hero.sun")}</div>
            <div className="hs-time">10:00</div>
            <div className="hs-name">{t("hero.sundaySvc")}</div>
            <span className="hs-badge">{t("hero.mainSvc")}</span>
          </div>
        </div>

        <div style={{ marginTop: 20, display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/map" className="btn btn-primary">{t("hero.findUs")}</Link>
          <Link to="/services" className="btn btn-outline">{t("hero.servicesEvents")}</Link>
        </div>
      </div>
    </header>
  );
}
