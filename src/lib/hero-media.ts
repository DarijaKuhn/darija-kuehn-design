import type { Asset } from "./site-content";
import christmasVideo from "@/assets/christmas-atmosphere.mp4.asset.json";
import christmasPoster from "@/assets/christmas-atmosphere.jpg.asset.json";

const CHRISTMAS_SOURCE = "/uploads/assets/IMG_8507_a402c447.mov";

export function selectChristmasBackground(assets: Asset[]) {
  const selected = assets
    .filter((asset) =>
      ["banner", "banner-video"].includes(asset.category) &&
      asset.name.trim().toLocaleLowerCase("ru") === "рождественская атмосфера" &&
      /\.(mp4|webm|mov|m4v|ogv|3gp|3gpp)(\?|$)/i.test(asset.fileUrl),
    )
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

  return {
    image: christmasPoster.url,
    video: !selected || selected.fileUrl === CHRISTMAS_SOURCE
      ? christmasVideo.url
      : selected.fileUrl,
  };
}