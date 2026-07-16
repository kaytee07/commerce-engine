export function formatMoney(amountMinorUnits: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amountMinorUnits / 100);
}
