const fav = (k) =>
  db.favorites.find(
    (x) => x.owner === (user?.id || "visitor") && x.target === k,
  );
const heart = (k) =>
  btn(
    "favorite",
    fav(k) ? "Favorilerden çıkar" : "Favorilere Ekle",
    k,
    "heart " + (fav(k) ? "liked" : ""),
    "heart",
  );
actions.favorite = (k) => {
  if (fav(k)) db.favorites.splice(db.favorites.indexOf(fav(k)), 1);
  else put("favorites", { owner: user?.id || "visitor", target: k });
  save();
  if (page === "favorites" || param("tab") === "favorites") return refresh();
  $$("[data-action=favorite]")
    .filter((b) => b.dataset.id === k)
    .forEach((b) => (b.outerHTML = heart(k)));
  paint();
  toast(fav(k) ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
};
routes.favorites = () =>
  "<h1>Favorilerim</h1>" +
  demo() +
  grid(
    db.providers
      .filter((p) => fav(p.id) && visible(p))
      .map(providerCard)
      .join("") +
      db.services
        .filter((s) => fav(s.id) && live(s))
        .map(serviceCard)
        .join(""),
  );
