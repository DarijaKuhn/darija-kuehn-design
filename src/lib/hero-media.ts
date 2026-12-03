import type { Asset } from "./site-content";
import frauenkircheVideo from "@/assets/frauenkirche2-v2.mp4.asset.json";
import frauenkirchePoster from "@/assets/frauenkirche2-v2.jpg.asset.json";

const FRAUENKIRCHE_SOURCE = "/uploads/assets/IMG_8505_749159b3.mov";
// External hosting rewrites unknown relative paths to index.html, so the CDN
// copy must use its absolute Lovable URL rather than the current site's origin.
const ASSET_ORIGIN = "https://id-preview--2934dca8-bc6c-431c-9cd9-03436b0982ae.lovable.app";
const FRAUENKIRCHE_VIDEO_URL = `${ASSET_ORIGIN}${frauenkircheVideo.url}`;
export const FRAUENKIRCHE_POSTER_URL = `${ASSET_ORIGIN}${frauenkirchePoster.url}`;

export function selectFrauenkircheBackground(assets: Asset[]) {
  const selected = assets
    .filter((asset) =>
      ["banner", "banner-video"].includes(asset.category) &&
      asset.name.trim().toLocaleLowerCase("ru") === "фрауенкирхе2" &&
      /\.(mp4|webm|mov|m4v|ogv|3gp|3gpp)(\?|$)/i.test(asset.fileUrl),
    )
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

  return {
    image: FRAUENKIRCHE_POSTER_URL,
    video: !selected || selected.fileUrl === FRAUENKIRCHE_SOURCE
      ? FRAUENKIRCHE_VIDEO_URL
      : selected.fileUrl,
  };
}
