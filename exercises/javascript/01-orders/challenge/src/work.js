// TODO Finance needs totals by currency. Filter unpaid orders and sum cents per currency without mutating inputs. Two paid USD orders of 3 and 4 total 7. Empty input returns an empty object.
export function totals(rows) {
  return {};
}
export function demo() {
  return totals([
    { paid: true, currency: "USD", cents: 3 },
    { paid: false, currency: "USD", cents: 6 },
    { paid: true, currency: "USD", cents: 4 },
  ]);
}
