const customerTabs = {
  overview: "Genel Bakış",
  requests: "Taleplerim",
  offers: "Gelen Teklifler",
  bookings: "Rezervasyonlarım",
  messages: "Mesajlar",
  favorites: "Favorilerim",
  reviews: "Değerlendirmelerim",
  notifications: "Bildirimler",
  settings: "Profil Ayarları",
};
const providerTabs = {
  overview: "Genel Bakış",
  jobs: "Yeni İş Fırsatları",
  offers: "Tekliflerim",
  services: "Hizmet İlanlarım",
  active: "Aktif İşler",
  bookings: "Rezervasyonlarım",
  calendar: "Takvim",
  messages: "Mesajlar",
  earnings: "Kazançlarım",
  reviews: "Müşteri Yorumları",
  pricing: "Üyelik Planları",
  notifications: "Bildirimler",
  settings: "Profil Ayarları",
};
const stats = (pairs) =>
  '<div class="grid stats">' +
  pairs
    .map(([label, value]) =>
      box("<span>" + h(label) + "</span><strong>" + h(value) + "</strong>"),
    )
    .join("") +
  "</div>";
const tabKey = () => param("tab") || "overview";
function dashboard() {
  if (!user) return gate();
  if (page !== role + "-dashboard")
    return narrow(
      link(panel(), "Panelim", "btn") +
        link("login.html", "Hesap Değiştir", "soft"),
    );
  let provider = role === "provider",
    tabs = provider
      ? providerTabs
      : role === "admin"
        ? adminTabs
        : customerTabs,
    tab = tabKey();
  let side = Object.entries(tabs)
    .map(([k, l]) =>
      link(
        ["messages", "pricing"].includes(k) ? k + ".html" : panel(k),
        l,
        k === tab ? "active" : "",
      ),
    )
    .join("");
  let content =
    tab === "notifications"
      ? notifications()
      : role === "admin"
        ? adminView(tab)
        : panelView(tab, provider);
  return `<div class="between">${row(avatar(user.id) + "<b>" + h(user.name) + "</b>")}${row(link("login.html", "Hesap Değiştir", "soft") + (role === "admin" ? "" : btn("switch", provider ? "Müşteri Paneli" : "Hizmet Veren Paneli", "", "soft", "repeat")))}</div><div class="layout"><aside class="side">${side}${btn("logout", "Çıkış Yap", "", "plain", "log-out")}</aside><div><h1>${h(tabs[tab] || "Panelim")}</h1>${demo()}${content || empty()}</div></div>`;
}
for (let r of ["customer", "provider", "admin"])
  routes[r + "-dashboard"] = dashboard;
function notifications() {
  let list = db.notifications.filter((x) => x.owner === user.id);
  list.forEach((n) => (n.read = true));
  save();
  return list
    .map((n) =>
      box(
        link(n.url, n.body) +
          "<p>" +
          h(new Date(n.createdAt).toLocaleString()) +
          "</p>",
      ),
    )
    .join("");
}
function panelView(tab, isPro) {
  let k = user.id,
    p = pro(k),
    mine = (j) => (isPro ? j.provider === k : j.owner === k),
    requests = db.requests.filter(mine),
    bookings = db.bookings.filter(mine),
    all = [...requests, ...bookings],
    done = all.filter((j) => j.status === "Tamamlandı"),
    ongoing = all.filter((j) =>
      ["Hizmet Veren Seçildi", "Devam Ediyor"].includes(j.status),
    ),
    offers = db.offers.filter((o) =>
      isPro ? o.provider === k : requests.some((j) => j.id === o.job),
    ),
    earnings = currencies.map((c) => [
      c,
      money(
        done
          .filter((j) => j.currency === c)
          .reduce((a, j) => a + Number(j.price), 0),
        c,
      ),
    ]);
  switch (tab) {
    case "overview":
      return isPro
        ? stats([
            ["Yeni iş fırsatları", opportunities().length],
            ["Gönderilen teklifler", offers.length],
            [
              "Kabul edilen teklifler",
              offers.filter((o) => o.status === "Kabul edildi").length,
            ],
            ["Tamamlanan işler", done.length],
            ["Ortalama puan", average(k)],
            ["Tahmini kazanç", earnings.map((x) => x[1]).join(" · ")],
          ]) +
            row(
              link(panel("jobs"), "Yeni İş Fırsatları", "btn") +
                btn("listing", "İlan Oluştur", "", "soft") +
                btn(
                  "availability",
                  p.available
                    ? "Meşgul olarak işaretle"
                    : "Müsait olarak işaretle",
                  "",
                  "soft",
                ),
            )
        : stats([
            ["Aktif talepler", requests.filter(openJob).length],
            [
              "Gelen teklifler",
              offers.filter((o) => o.status === "Bekliyor").length,
            ],
            ["Planlanan hizmetler", ongoing.length],
            ["Tamamlanan işler", done.length],
          ]) +
            link("create-request.html", "Talep Oluştur", "btn", "plus") +
            '<h2 class="space">Taleplerim</h2>' +
            requests.slice(0, 3).map(jobCard).join("");
    case "requests":
      return (
        link("create-request.html", "Talep Oluştur", "btn") +
        "<hr>" +
        requests.map(jobCard).join("")
      );
    case "bookings":
      return bookings.map(jobCard).join("");
    case "active":
      return ongoing.concat(done).map(jobCard).join("");
    case "calendar":
      return ongoing
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((j) => "<h3>" + h(j.date) + "</h3>" + jobCard(j))
        .join("");
    case "earnings":
      return (
        stats(earnings) +
        "<p>Tahmini tutarlar. Ödeme alınmaz.</p>" +
        done.map(jobCard).join("")
      );
    case "favorites":
      return routes.favorites();
    case "reviews":
      return db.reviews
        .filter((r) => mine(r) && !r.hidden)
        .map(reviewCard)
        .join("");
    case "services":
      return (
        btn("listing", "İlan Oluştur") +
        "<hr>" +
        servicesOf(k)
          .map((s) =>
            box(
              row(
                link(detail(s.id), s.title) +
                  btn("listing", "Düzenle", s.id, "soft"),
              ),
            ),
          )
          .join("")
      );
    case "settings":
      return settings(isPro ? p : null);
    case "jobs":
      return jobsView();
    case "offers":
      return isPro
        ? offers.map(offerCard).join("")
        : requests
            .filter((j) => offers.some((o) => o.job === j.id))
            .map(jobCard)
            .join("");
    default:
      return link(panel(), "Genel Bakış", "btn");
  }
}
actions.availability = () => {
  let p = pro(user.id);
  p.available = !p.available;
  refresh("Müsaitlik");
};
function settings(p) {
  bindForm((d) => {
    let personProfile = pro(user.id);
    Object.assign(user, {
      name: d.name,
      city: d.city,
      ...(d.photo ? { photo: d.photo } : {}),
    });
    if (personProfile) {
      Object.assign(personProfile, d, {
        areas: [d.city, ...personProfile.areas.filter((x) => x !== d.city)],
      });
      if (p) {
        p.available = !!d.available;
        p.urgent = !!d.urgent;
        if (d.portfolio) (p.gallery ??= []).push(d.portfolio);
      }
    }
    refresh("Profil");
  });
  return (
    "<form>" +
    field("name", "Ad", user.name) +
    select("city", "Bölge", cities, user.city) +
    file("photo", "Profil fotoğrafı") +
    (p
      ? area("about", "Hakkında", p.about) +
        check("available", "Müsait", p.available) +
        check("urgent", "Acil hizmet", p.urgent) +
        file("portfolio", "Portföy")
      : "") +
    submit("Kaydet") +
    "</form>"
  );
}
