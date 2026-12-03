import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";
import { loadContent } from "@/lib/site-content";
import { selectChristmasBackground } from "@/lib/hero-media";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "FECG Dresden — Евангельская церковь, богослужения Вс 10:00" },
      { name: "description", content: "Русскоязычная евангельская церковь в Дрездене. Воскресные богослужения в 10:00. Altenberger Str. 87, 01279 Dresden." },
      { property: "og:title", content: "FECG Dresden — Евангельская церковь, богослужения Вс 10:00" },
      { property: "og:description", content: "Русскоязычная евангельская церковь в Дрездене. Воскресные богослужения в 10:00. Altenberger Str. 87, 01279 Dresden." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const { t } = useI18n();
  const [heroMedia, setHeroMedia] = useState(() => selectChristmasBackground([]));

  useEffect(() => {
    let alive = true;
    loadContent().then((content) => {
      if (!alive) return;
      setHeroMedia(selectChristmasBackground(content.assets));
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
          ref={(el) => {
            if (el && window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.pause();
          }}
        />
      )}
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
