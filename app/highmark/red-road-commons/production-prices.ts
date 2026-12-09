export const productionPrices = {
  selfSetup: 800,
  videographer: 1750,
  actor: 1500,
};

export function dollars(amount: number) {
  return "$" + amount.toLocaleString("en-US");
}
