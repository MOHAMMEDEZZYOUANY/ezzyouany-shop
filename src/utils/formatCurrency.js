const madFormatter = new Intl.NumberFormat("fr-MA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export default function formatCurrency(amount) {
  return `${madFormatter.format(amount)} MAD`;
}
