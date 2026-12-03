import type { Asset } from "./site-content";
import logoAsset from "@/assets/fecg-logo-redesign.jpg.asset.json";

// The admin upload "Ре-дизайен лого" ships as a JPG with white padding around
// the artwork. The CDN copy is cropped to the mark so it renders at the same
// visual size as the previous logo at the identical CSS heights.
const LOGO_SOURCE = "/uploads/assets/e8282791-726c-4cd3-bdda-13475393700f_e05be3b1.jpg";

// External hosting rewrites unknown relative paths to index.html, so the CDN
// copy must use its absolute Lovable URL rather than the current site's origin.
const ASSET_ORIGIN = "https://id-preview--2934dca8-bc6c-431c-9cd9-03436b0982ae.lovable.app";

export const SITE_LOGO_URL = `${ASSET_ORIGIN}${logoAsset.url}`;

const VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|3gp|3gpp)(\?|$)/i;

export function selectSiteLogo(assets: Asset[]): string {
  const selected = assets
    .filter((asset) => asset.category === "logo" && !VIDEO_EXT.test(asset.fileUrl))
    .sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""))[0];

  if (!selected) return SITE_LOGO_URL;

  // That upload ships with white padding around the artwork, so it is served
  // from the cropped CDN copy to keep the previous logo's size. Every other
  // file in the banner-logo section is used exactly as the admin uploaded it.
  if (selected.fileUrl === LOGO_SOURCE) return SITE_LOGO_URL;

  return selected.fileUrl;
}
