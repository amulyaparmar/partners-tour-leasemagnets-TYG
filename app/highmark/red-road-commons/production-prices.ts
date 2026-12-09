export const productionPrices = {
  selfSetup: 800,
  videographer: 1750,
  actor: 1500,
  lifestyleMedia: 800,
  serverTracking: 500,
};

export const lifestyleMediaLabel = "LeaseMagnets AI media upgrades & Lifestyle videos";
export const websiteUpgrades = [
  { id: "lifestyleMedia", label: lifestyleMediaLabel },
  { id: "serverTracking", label: "Server-side conversion tracking" },
] as const;
export const monthlyPrices = { software: 300, website: 50 };
export const websitePhotoFee = "$1,000";
export const videoViewAllowance = "5,000 views on YouTube Ads or 4,500 views on Meta Ads";
export const softwareServices = [
  { id: "leasing-agent", label: "Video-first Virtual Leasing Agent", price: 200 },
  { id: "neighborhood", label: "Neighborhood Tours with interactive map", price: 50 },
  { id: "video-views", label: "Targeted or retargeted managed video ads done for you", detail: videoViewAllowance, price: 150 },
  { id: "instagram", label: "LeaseMagnets Instagram embed", price: 25 },
] as const;
export type SoftwareServiceId = (typeof softwareServices)[number]["id"];

export function dollars(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}
