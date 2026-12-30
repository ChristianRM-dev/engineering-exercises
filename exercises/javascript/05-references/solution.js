// Spread copies a single level. Copy only objects on the edited path to preserve structural sharing.
export function edit(user, city) {
  return { ...user, address: { ...user.address, city } };
}
export function demo() {
  return edit({ address: { city: "Quito" } }, "Lima");
}
