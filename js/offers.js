actions.listing = (k) => {
  let p = pro(user.id),
    s = get("services", k) || { cat: p.cat, price: p.price, provider: p.id };
  if (s.provider !== user.id) return;
  modal(
    k ? "Düzenle" : "İlan Oluştur",
    categoryFields(s) +
      field("title", "Hizmet başlığı", s.title) +
      area("description", "Açıklama", s.description) +
      file("image", "Kapak fotoğrafı") +
      number("price", "Başlangıç fiyatı ₺", s.price) +
      field("duration", "Süre", s.duration) +
      field("included", "Dahil olanlar", s.included) +
      field("extra", "Ek hizmetler", s.extra),
    (d) => {
      let { image, ...fields } = d;
      put("services", {
        ...s,
        ...fields,
        pic: image || s.pic || category(d).pic,
      });
      p.price = Math.min(...servicesOf(p.id).map((x) => +x.price));
      p.cats = [
        ...new Set(
          servicesOf(p.id)
            .map((x) => x.cat)
            .concat(p.cat),
        ),
      ];
      refresh("İlan kaydedildi");
    },
  );
};
actions.book = (k) => {
  if (!user || role === "admin") return go(needLogin());
  let s = get("services", k),
    p = pro(s?.provider || k);
  if (p.id === user.id) return toast("Kendi hizmetiniz");
  if (!p.available) return toast("Meşgul");
  let packages = s?.cat === "categories5";
  modal(
    "Rezervasyon Talep Et",
    (packages
      ? select(
          "pack",
          "Paket",
          ["Basic", "Standard", "Premium"].map((l, i) => [
            i,
            l + " · " + money(s.price * (1 + i / 2)),
          ]),
        )
      : "") +
      select("city", "Bölge", p.areas) +
      dateField("date", "Tarih", today()) +
      area("description", "Açıklama"),
    (d) => {
      let title = s?.title || specialty(p);
      put("bookings", {
        ...d,
        title:
          title +
          (packages ? " · " + ["Basic", "Standard", "Premium"][d.pack] : ""),
        item: s?.item || title,
        listing: s?.id,
        provider: p.id,
        owner: user.id,
        currency: "TRY",
        price: (s?.price || p.price) * (1 + (+d.pack || 0) / 2),
        status: "Bekliyor",
      });
      notify(p.id, title, panel("bookings", "provider"));
      db.role = "customer";
      go(panel("bookings", "customer"), "Rezervasyon");
    },
    "Talep Gönder",
  );
};
actions.offer = (k) => {
  let j = job(k);
  if (role !== "provider" || !opportunity(j, pro(user.id))) return;
  modal(
    "Teklif Gönder",
    number("price", "Fiyat") +
      select("currency", "Para birimi", currencies) +
      area("description", "Teklif açıklaması") +
      field("duration", "Tahmini süre") +
      dateField("date", "Müsait tarih", today()) +
      field("included", "Dahil olanlar"),
    (d) => {
      put("offers", { ...d, job: k, provider: user.id, status: "Bekliyor" });
      j.updatedAt = new Date().toISOString();
      j.status = "Teklif Alınıyor";
      notify(j.owner, j.title, panel("offers", "customer"));
      go(panel("offers"), "Teklif gönderildi");
    },
    "Teklif Gönder",
  );
};
const offerCard = (o) => {
  let p = pro(o.provider),
    j = job(o.job);
  return box(
    `<b>${h(j.title)}</b><p>${link(profile(p.id), p.name)} ${rate(p)} · ${p.years} ${t("yıl", "years")} · ${availability(p)}</p><h3>${money(o.price, o.currency)}</h3><p>${h(o.status)} · ${h(o.date)} · ${h(o.duration)}</p><p>${h(o.description)}</p><p>${h(o.included)}</p>${row((o.status === "Bekliyor" && j.owner === user.id && visible(p) ? btn("accept", "Teklifi Kabul Et", o.id) + btn("reject", "Teklifi Reddet", o.id, "danger") : "") + link(path("messages", { id: user.id === j.owner ? p.id : j.owner, job: j.id }), "Mesaj Gönder", "soft"))}`,
  );
};
function decide(k, yes) {
  let o = get("offers", k),
    j = job(o.job);
  if (j.owner !== user.id || !openJob(j) || o.status !== "Bekliyor") return;
  o.updatedAt = j.updatedAt = new Date().toISOString();
  o.status = yes ? "Kabul edildi" : "Reddedildi";
  let rest = db.offers.filter((x) => x.job === j.id && x.status === "Bekliyor");
  if (yes) {
    Object.assign(j, {
      provider: o.provider,
      price: o.price,
      currency: o.currency,
      date: o.date,
      status: "Hizmet Veren Seçildi",
    });
    rest.forEach((x) => {
      x.status = "Seçilmedi";
      notify(x.provider, x.status, panel("offers", "provider"));
    });
  } else if (!rest.length) j.status = "Açık";
  notify(
    o.provider,
    j.title + " · " + o.status,
    panel(yes ? "active" : "offers", "provider"),
  );
  refresh(o.status);
}
actions.accept = (k) => decide(k, true);
actions.reject = (k) => decide(k, false);
for (let [action, status] of Object.entries({
  cancel: "İptal Edildi",
  start: "Devam Ediyor",
  complete: "Tamamlandı",
  approveBooking: "Hizmet Veren Seçildi",
})) {
  actions[action] = (k) => {
    let j = job(k),
      own = j.owner === user.id;
    if (!own && j.provider !== user.id) return;
    if (
      action === "complete" &&
      (!own || !["Hizmet Veren Seçildi", "Devam Ediyor"].includes(j.status))
    )
      return;
    if (action === "start" && (own || j.status !== "Hizmet Veren Seçildi"))
      return;
    if (action === "approveBooking" && (own || j.status !== "Bekliyor")) return;
    if (action === "cancel" && !openJob(j) && j.status !== "Bekliyor") return;
    j.updatedAt = new Date().toISOString();
    j.status = status;
    if (action === "cancel")
      db.offers
        .filter((o) => o.job === k && o.status === "Bekliyor")
        .forEach((o) => (o.status = status));
    let other = own ? j.provider : j.owner;
    if (other)
      notify(
        other,
        j.title + " · " + status,
        panel(
          j.listing || get("bookings", k)
            ? "bookings"
            : own
              ? "active"
              : "requests",
          own ? "provider" : "customer",
        ),
      );
    refresh(status);
  };
}
