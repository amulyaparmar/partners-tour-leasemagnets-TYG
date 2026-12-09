export const productionPrices = {
  selfSetup: 800,
  videographer: 1750,
  actor: 1500,
};

export const monthlyPrices = { software: 300, website: 50 };
export const monthlyAdViews = "6,000";

export function dollars(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}
