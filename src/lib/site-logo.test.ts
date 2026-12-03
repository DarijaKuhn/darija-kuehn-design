import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { selectSiteLogo, SITE_LOGO_URL } from "./site-logo";
import type { Asset } from "./site-content";

const asset = (name: string, fileUrl: string, createdAt: string, category = "logo"): Asset => ({
  id: fileUrl, category, name, fileUrl, createdAt, description: "",
});

describe("FECG site logo", () => {
  test("prefers the newest logo asset over an older one", () => {
    assert.equal(selectSiteLogo([
      asset("Removal-518.png", "/uploads/assets/Removal-518_86e18fc0.png", "2026-07-04"),
      asset("Ре-дизайен лого", "/uploads/assets/e8282791-726c-4cd3-bdda-13475393700f_e05be3b1.jpg", "2026-12-03"),
    ]), SITE_LOGO_URL);
  });

  test("serves the named redesign upload from the cropped CDN copy", () => {
    assert.equal(
      selectSiteLogo([asset("Ре-дизайен лого", "/uploads/assets/e8282791-726c-4cd3-bdda-13475393700f_e05be3b1.jpg", "2026-12-03")]),
      SITE_LOGO_URL,
    );
    assert.equal(SITE_LOGO_URL.endsWith("fecg-logo-redesign.jpg"), true);
  });

  test("falls back to the CDN copy when the admin has no logo yet", () => {
    assert.equal(selectSiteLogo([]), SITE_LOGO_URL);
  });

  test("ignores video assets filed under the logo category", () => {
    assert.equal(
      selectSiteLogo([asset("Банер видео небо", "/uploads/assets/IMG_6602_531d6bd5.mov", "2026-07-22")]),
      SITE_LOGO_URL,
    );
  });

  test("uses an absolute URL that external hosting cannot rewrite to HTML", () => {
    assert.match(SITE_LOGO_URL, /^https:\/\//);
  });
});
