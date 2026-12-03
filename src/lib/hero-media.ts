import type { Asset } from "./site-content";
import frauenkircheVideo from "@/assets/frauenkirche2-v2.mp4.asset.json";
import frauenkirchePoster from "@/assets/frauenkirche2-v2.jpg.asset.json";

const FRAUENKIRCHE_SOURCE = "/uploads/assets/IMG_8505_749159b3.mov";

export function selectFrauenkircheBackground(assets: Asset[]) {
  const selected = assets
    .filter((asset) =>
      ["banner", "banner-video"].includes(asset.category) &&
      asset.name.trim().toLocaleLowerCase("ru") === "фрауенкирхе2" &&
      /\.(mp4|webm|mov|m4v|ogv|3gp|3gpp)(\?|$)/i.test(asset.fileUrl),
    )
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

  return {
    image: frauenkirchePoster.url,
    video: !selected || selected.fileUrl === FRAUENKIRCHE_SOURCE
      ? frauenkircheVideo.url
      : selected.fileUrl,
  };
}
