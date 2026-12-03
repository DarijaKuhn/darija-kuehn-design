import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { selectChristmasBackground } from "./hero-media";
import type { Asset } from "./site-content";

const asset = (name: string, fileUrl: string, createdAt: string): Asset => ({
  id: fileUrl, category: "banner-video", name, fileUrl, createdAt, description: "",
});

describe("Christmas homepage background", () => {
  test("selects Рождественская атмосфера even when a newer unrelated banner exists", () => {
    assert.equal(selectChristmasBackground([
      asset("Рождественская атмосфера ", "/uploads/christmas.mp4", "2026-12-03"),
      asset("Небо", "/uploads/sky.mp4", "2026-12-04"),
    ]).video, "/uploads/christmas.mp4");
  });

  test("uses the compatible copy of the selected original video", () => {
    const selected = selectChristmasBackground([
      asset("Рождественская атмосфера ", "/uploads/assets/IMG_8507_a402c447.mov", "2026-12-03"),
    ]);
    assert.equal(selected.video, selectChristmasBackground([]).video);
    assert.equal(selected.video.endsWith("christmas-atmosphere.mp4"), true);
  });
});