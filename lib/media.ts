/*
  Site imagery.

  Editorial images were generated for the redesign and currently load from the
  Higgsfield CDN. To serve them from this site instead (recommended before going
  live), run:   npm run localize-images
  That downloads every file into /public/images/site/ and flips USE_LOCAL below.

  Real event photos (portfolio, piñatas, foam cutouts) live in /public/images/.
*/

export const USE_LOCAL = false;

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3HkHSptqVH9zGate3ynWC6OorCM/";

export const remoteFiles = {
  hero: "hf_20261205_201920_34f00478-31e0-4965-80bc-74f23a746179.png",
  weddings: "hf_20261205_201832_d2aaba1c-d592-4bf8-904f-78f531c8789a.png",
  quince: "hf_20261205_201921_f5db95c7-4bb6-4b2a-ac66-9de2bf83cf02.png",
  celebrations: "hf_20261205_201832_4624c796-a356-41bf-932f-12844986938d.png",
  babyShower: "hf_20261205_201832_852030c3-7fe2-4bc7-b20e-85f755bde899.png",
  corporate: "hf_20261205_201924_0de433ea-9321-4f62-97b0-e5315beb7055.png",
  centerpiece: "hf_20261205_201833_9e551bad-85bc-4f53-87dd-f172d7649b9a.png",
  tables: "hf_20261205_201833_ffa07cd4-6a33-4fd4-9d6d-0bd9f06cb3b0.png",
  chairs: "hf_20261205_201831_8cf8f123-2c8b-4fb3-aa2d-27bfeb04dcdd.png",
  tents: "hf_20261205_201920_9bd9f507-87f4-4aee-bc81-8aaac99889a5.png",
  heaters: "hf_20261205_201831_23c5ba4a-6944-4b16-a15f-e1cc3ebf4b73.png",
  atelier: "hf_20261205_201832_35d8e2ee-cd32-40c9-a598-ef31bf4c9f28.png",
  banner: "hf_20261205_201104_8f03f938-b2a7-41ac-bf9b-ab6943ef38b4.png",
} as const;

export type MediaKey = keyof typeof remoteFiles;

/* Offline preview only: swaps generated images for real photos so the layout
   can be checked without network access. Never set in production. */
const offlineStandIns: Record<MediaKey, string> = {
  hero: "/images/decoration12.jpg",
  weddings: "/images/decoration4.jpg",
  quince: "/images/decoration7.jpg",
  celebrations: "/images/decoration2.jpg",
  babyShower: "/images/decoration6.jpg",
  corporate: "/images/decoration10.jpg",
  centerpiece: "/images/decoration11.jpg",
  tables: "/images/decoration1.jpg",
  chairs: "/images/decoration12.jpg",
  tents: "/images/decoration9.jpg",
  heaters: "/images/decoration13.jpg",
  atelier: "/images/decoration5.jpg",
  banner: "/images/decoration14.jpg",
};

export function media(key: MediaKey): string {
  if (process.env.NEXT_PUBLIC_OFFLINE_PREVIEW === "1") return offlineStandIns[key];
  if (USE_LOCAL) return `/images/site/${key}.png`;
  return CDN + remoteFiles[key];
}

export const CDN_HOST = "d8j0ntlcm91z4.cloudfront.net";
