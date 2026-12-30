// TODO Editing a draft changes the live profile. Fix the nested mutation while preserving unrelated references. Editing the city to Lima leaves the original city Quito and keeps the preferences reference.
export function edit(user, city) {
  const draft = { ...user };
  draft.address.city = city;
  return draft;
}
export function demo() {
  return edit({ address: { city: "Quito" } }, "Lima");
}
