export function edit(user, city) {
  // Copy both levels so the original address stays unchanged.
  return { ...user, address: { ...user.address, city } };
}
export function demo() {
  return edit({ address: { city: "Quito" } }, "Lima");
}
