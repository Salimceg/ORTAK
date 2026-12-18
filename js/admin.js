const adminTabs = {
  overview: "Dashboard",
  users: "Kullanıcılar",
  providers: "Hizmet Verenler",
  verification: "Doğrulama Talepleri",
  requests: "Hizmet Talepleri",
  services: "Hizmet İlanları",
  offers: "Teklifler",
  bookings: "Rezervasyonlar",
  categories: "Kategoriler",
  cities: "Bölgeler",
  reviews: "Yorumlar",
  reports: "Şikayetler",
  plans: "Üyelikler",
  finance: "Finans",
  settings: "Site Ayarları",
  notifications: "Bildirimler",
};
const planCards = (edit) =>
  grid(
    db.plans
      .map((p, i) =>
        box(
          "<h3>" +
            h(p.name) +
            "</h3><b>" +
            money(p.price) +
            "</b><p>" +
            h(p.description) +
            "</p>" +
            (edit
              ? btn("plan", "Düzenle", p.id)
              : i
                ? "<b>Yakında</b>"
                : link("onboarding.html", "Hizmet Ver", "btn")),
        ),
      )
      .join(""),
  );
routes.pricing = () =>
  "<h1>Üyelik Planları</h1><p>Demo fiyatları. Ödeme alınmaz. Ücretli üyelik doğrulama sağlamaz.</p>" +
  planCards(false);
function adminView(tab) {
  let records = (rows, fn) => rows.map((r) => box(fn(r))).join("") || empty();
  let summary = Object.entries(adminTabs)
    .filter(([k]) => Array.isArray(db[k]))
    .map(([k, l]) => [l, db[k].length]);
  switch (tab) {
    case "overview":
      return (
        "<b>Demo yönetimi · Gerçek erişim güvenliği sağlamaz.</b>" +
        stats(summary.slice(0, 6)) +
        box(
          summary
            .map(
              ([l, n]) =>
                `<label>${l} · ${n}<progress value="${n}" max="${Math.max(...summary.map((x) => x[1]), 1)}"></progress></label>`,
            )
            .join(""),
        ) +
        '<h2 class="space">Son işlemler</h2>' +
        records(db.audit.slice(0, 40), (x) =>
          h([x.date, person(x.actor), x.event].join(" · ")),
        )
      );
    case "users":
      return records(db.users, (x) =>
        row(
          h(x.name) +
            " " +
            h(x.city) +
            (x.id === "a"
              ? ""
              : btn(
                  "block",
                  x.blocked ? "Etkinleştir" : "Askıya Al",
                  x.id,
                  "soft",
                )),
        ),
      );
    case "providers":
    case "verification":
      return records(
        db.providers.filter(
          (p) => tab === "providers" || (p.verify && !p.approved),
        ),
        (x) =>
          row(
            link(profile(x.id), x.name) +
              (x.approved
                ? "<b>Onaylandı (demo)</b>"
                : btn("approve", "Profili Onayla", x.id)),
          ),
      );
    case "requests":
    case "bookings":
      return records(db[tab], (x) =>
        h(
          [
            x.title,
            person(x.owner),
            x.city,
            x.status,
            x.provider && person(x.provider),
          ]
            .filter(Boolean)
            .join(" · "),
        ),
      );
    case "offers":
      return records(db.offers, (x) =>
        h(
          [
            job(x.job).title,
            person(x.provider),
            money(x.price, x.currency),
            x.status,
          ].join(" · "),
        ),
      );
    case "services":
      return records(db.services, (x) =>
        row(
          h(x.title) +
            btn(
              "remove",
              x.removed ? "Geri Al" : "İlanı Kaldır",
              x.id,
              "danger",
            ),
        ),
      );
    case "categories":
      return (
        btn("category", "Kategori Ekle") +
        "<hr>" +
        records(db.categories, (x) =>
          row(h(x.name) + btn("category", "Düzenle", x.id, "soft")),
        )
      );
    case "cities":
      return cities.map((x) => box(h(x))).join("");
    case "reviews":
      return records(db.reviews, (x) =>
        row(
          h(person(x.provider) + " · " + x.body) +
            btn("moderate", x.hidden ? "Yayınla" : "Gizle", x.id, "soft"),
        ),
      );
    case "reports":
      return records(
        db.reports,
        (x) =>
          h([x.body, x.target, x.status].join(" · ")) +
          btn("resolve", "İncelendi", x.id, "soft"),
      );
    case "plans":
      return planCards(true);
    case "finance":
      return (
        "<p>Ödeme ve komisyon entegrasyonu henüz etkin değil.</p>" +
        stats([
          [
            "Tamamlanan işler",
            db.providers.reduce((sum, p) => sum + completed(p.id).length, 0),
          ],
        ])
      );
    case "settings":
      bindForm((d) => {
        db.notice = d.notice;
        refresh("Duyuru");
      });
      return (
        "<form>" +
        field("notice", "Ana sayfa duyurusu", db.notice, "text", "optional") +
        submit("Kaydet") +
        "</form>"
      );
  }
}
const adminOnly = (fn) => (k) => {
  if (role === "admin") fn(k);
};
for (let [a, table, prop] of [
  ["block", "users", "blocked"],
  ["approve", "providers", "approved"],
  ["remove", "services", "removed"],
  ["moderate", "reviews", "hidden"],
])
  actions[a] = adminOnly((k) => {
    let x = get(table, k);
    if (k === "a") return;
    x[prop] = !x[prop];
    refresh(a + " · " + k);
  });
actions.resolve = adminOnly((k) => {
  get("reports", k).status = "İncelendi";
  refresh("Şikayet");
});
actions.category = adminOnly((k) => {
  let c = get("categories", k) || { items: [], icon: "layers", pic: 5 };
  modal(
    "Kategoriler",
    field("name", "Kategori", c.name) +
      field("items", "Alt kategoriler (virgülle)", c.items.join(", ")),
    (d) => {
      let items = d.items
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);
      if (!items.length) return alert("Alt kategori ekleyin");
      put("categories", { ...c, name: d.name, items });
      refresh("Kategori");
    },
  );
});
actions.plan = adminOnly((k) => {
  let p = get("plans", k);
  modal(
    p.name,
    number("price", "₺", p.price, 0) +
      area("description", "Açıklama", p.description),
    (d) => {
      put("plans", { id: k, ...d });
      refresh("Üyelik");
    },
  );
});
const info = {
  about: [
    "Hakkımızda",
    "İhtiyacın olan hizmet, bir tık uzağında. AdaHizmet Kuzey Kıbrıs’ta yerel ustalar, serbest çalışanlar ve müşterileri buluşturur.",
  ],
  contact: [
    "İletişim",
    "Demo yönetimine mesaj gönder. Mesaj yalnızca bu tarayıcıda görünür.",
  ],
  privacy: [
    "Gizlilik Politikası",
    "Demo kayıtları tarayıcıda tutulur. Aynı cihazı kullananlar demo hesaplarına erişebilir. Kişisel bilgi girmeyin. Site verilerini temizleyerek kayıtları silebilirsiniz.",
  ],
  cookies: [
    "Çerez Politikası",
    "Bu prototip oturum, dil, mesajlar ve favoriler için LocalStorage kullanır. İzleme çerezi eklemez.",
  ],
  terms: [
    "Kullanım Koşulları",
    "Teklifler ve rezervasyonlar deneme amaçlıdır. Gerçek hizmet sunulmaz, ücret alınmaz. İçerik bildirimi için profil sayfasını kullanın.",
  ],
};
for (let [key, [title, body]] of Object.entries(info))
  routes[key] = () =>
    narrow(
      "<h1>" +
        title +
        "</h1>" +
        (key === "about" || key === "contact"
          ? demo()
          : "<b>Taslak · Profesyonel hukuki inceleme gerektirir.</b>") +
        "<p>" +
        body +
        "</p>" +
        link(
          key === "contact" ? "messages.html?id=a" : "services.html",
          key === "contact" ? "Mesaj Gönder" : "Hizmetler",
          "btn",
        ),
    );
