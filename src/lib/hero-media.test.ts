import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { selectFrauenkircheBackground } from "./hero-media";
import type { Asset } from "./site-content";

const asset = (name: string, fileUrl: string, createdAt: string): Asset => ({
  id: fileUrl, category: "banner-video", name, fileUrl, createdAt, description: "",
});

describe("Frauenkirche 2 homepage background", () => {
  test("selects Фрауенкирхе2 even when the older Фрауенкирхе banner exists", () => {
    assert.equal(selectFrauenkircheBackground([
      asset("Фрауенкирхе", "/uploads/frauenkirche.mp4", "2026-12-03"),
      asset("Фрауенкирхе2", "/uploads/frauenkirche2.mp4", "2026-12-03"),
    ]).video, "/uploads/frauenkirche2.mp4");
  });

  test("uses the compatible copy of the selected original video", () => {
    const selected = selectFrauenkircheBackground([
      asset("Фрауенкирхе2", "/uploads/assets/IMG_8505_749159b3.mov", "2026-12-03"),
    ]);
    assert.equal(selected.video, selectFrauenkircheBackground([]).video);
    assert.equal(selected.video.endsWith("frauenkirche2-v2.mp4"), true);
  });

  test("uses absolute CDN URLs that external hosting cannot rewrite to HTML", () => {
    const selected = selectFrauenkircheBackground([]);
    assert.match(selected.video, /^https:\/\//);
    assert.match(selected.image, /^https:\/\//);
  });
});
