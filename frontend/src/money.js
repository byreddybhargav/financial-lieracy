const integerCurrency = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const exactCurrency = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

export function formatCurrency(value, { compact = false } = {}) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount === 0) return "₹0";

  const sign = amount < 0 ? "−" : "";
  const absoluteAmount = Math.abs(amount);

  if (compact && absoluteAmount >= 10_000_000) {
    return `${sign}₹${integerCurrency.format(Math.round(absoluteAmount / 10_000_000))}Cr`;
  }
  if (compact && absoluteAmount >= 100_000) {
    return `${sign}₹${integerCurrency.format(Math.round(absoluteAmount / 100_000))}L`;
  }

  const formatter = Number.isInteger(absoluteAmount) ? integerCurrency : exactCurrency;
  return `${sign}₹${formatter.format(absoluteAmount)}`;
}

export function getNiceAxisMax(maxValue) {
  const maximum = Number(maxValue);
  if (!Number.isFinite(maximum) || maximum <= 0) return 1_000;

  const magnitude = 10 ** Math.floor(Math.log10(maximum));
  const normalized = maximum / magnitude;
  const multiplier = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return multiplier * magnitude;
}