import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { selectFrauenkircheBackground } from "./hero-media";
import type { Asset } from "./site-content";

const asset = (name: string, fileUrl: string, createdAt: string): Asset => ({
  id: fileUrl, category: "banner-video", name, fileUrl, createdAt, description: "",
});

describe("Frauenkirche homepage background", () => {
  test("selects Фрауенкирхе even when a newer unrelated banner exists", () => {
    assert.equal(selectFrauenkircheBackground([
      asset("Фрауенкирхе ", "/uploads/frauenkirche.mp4", "2026-12-03"),
      asset("Рождественская атмосфера", "/uploads/christmas.mp4", "2026-12-04"),
    ]).video, "/uploads/frauenkirche.mp4");
  });

  test("uses the compatible copy of the selected original video", () => {
    const selected = selectFrauenkircheBackground([
      asset("Фрауенкирхе ", "/uploads/assets/IMG_8507_bd36b911.mov", "2026-12-03"),
    ]);
    assert.equal(selected.video, selectFrauenkircheBackground([]).video);
    assert.equal(selected.video.endsWith("frauenkirche.mp4"), true);
  });
});
