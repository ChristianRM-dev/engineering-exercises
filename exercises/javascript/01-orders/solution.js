// A single pass avoids intermediate arrays. A null prototype supports arbitrary currency keys.
export function totals(rows) {
  const sums = Object.create(null);
  for (const { paid, currency, cents } of rows)
    if (paid) sums[currency] = (sums[currency] ?? 0) + cents;
  return sums;
}
export function demo() {
  return totals([
    { paid: true, currency: "USD", cents: 3 },
    { paid: false, currency: "USD", cents: 6 },
    { paid: true, currency: "USD", cents: 4 },
  ]);
}
