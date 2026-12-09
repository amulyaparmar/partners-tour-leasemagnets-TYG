export const productionPrices = {
  selfSetup: 800,
  videographer: 1750,
  actor: 1500,
};

export const monthlyPrices = { software: 300, website: 50 };
export const websitePhotoFee = "$1,000";
export const videoViewAllowance = "6,000 targeted or retargeted video views per month across Meta and YouTube";
export const softwareServices = [
  { id: "leasing-agent", label: "Video-first Virtual Leasing Agent", price: 200 },
  { id: "neighborhood", label: "Neighborhood Tours with interactive map", price: 50 },
  { id: "video-views", label: videoViewAllowance, price: 150 },
  { id: "instagram", label: "LeaseMagnets Instagram embed", price: 25 },
] as const;
export type SoftwareServiceId = (typeof softwareServices)[number]["id"];

export function dollars(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}
