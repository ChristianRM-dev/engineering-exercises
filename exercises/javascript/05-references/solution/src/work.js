export function edit(user, city) {
  return { ...user, address: { ...user.address, city } };
}
export function demo() {
  return edit({ address: { city: "Quito" } }, "Lima");
}
