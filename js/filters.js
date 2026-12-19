const visible = (p) => p && !get("users", p.id)?.blocked,
  live = (s) => s && !s.removed && visible(pro(s.provider));
const profile = (k) => path("provider-profile", { id: k }),
  detail = (k) => path("service-detail", { id: k });
const servicesOf = (k) =>
    db.services.filter((s) => s.provider === k && live(s)),
  specialty = (p) =>
    servicesOf(p.id)
      .map((s) => s.item)
      .join(" • ") || category(p).name;
const verified = (p) =>
  p.verified
    ? '<span class="verified" title="Demo">' + icon("badge-check") + "</span>"
    : "";
const availability = (p) =>
  p.available ? '<span class="green">Müsait</span>' : "Meşgul";
const rate = (p) =>
  `<span class="rating">★ ${average(p.id)} (${reviews(p.id).length})</span>`;
const contact = (p, s) =>
  link(
    path("create-request", {
      target: p.id,
      cat: s?.cat || p.cat,
      item: s?.item || servicesOf(p.id)[0]?.item || "",
    }),
    "Teklif İste",
    "soft",
  ) +
  link(
    path("messages", { id: p.id }),
    "Mesaj Gönder",
    "soft",
    "message-circle",
  );
function providerCard(p) {
  return box(
    `<div class="between"><div class="row">${avatar(p.id)}<div><b>${h(p.name)} ${verified(p)}</b><br>${rate(p)}</div></div>${heart(p.id)}</div><h3>${h(specialty(p))}</h3><p>${icon("map-pin")} ${h(p.city)} · ${h(p.years)} ${t("yıl deneyim", "years experience")}</p><div class="between"><b>${money(p.price)}+</b>${availability(p)}</div><hr>${row(link(profile(p.id), "Profili Gör", "btn") + contact(p))}`,
  );
}
function serviceCard(s) {
  return box(
    `<a class="cover" href="${detail(s.id)}">${pic(s.pic, s.title)}</a><div class="between">${link(detail(s.id), s.title)}${heart(s.id)}</div><p>${h(person(s.provider))} · ${h(pro(s.provider).city)} ${rate(pro(s.provider))}</p>${row("<b>" + money(s.price) + "+</b>" + link(detail(s.id), "İncele", "soft"))}`,
  );
}
routes.services = () =>
  "<h1>Hizmetler</h1>" +
  grid(
    db.categories
      .map((c) =>
        box(
          pic(c.pic, c.name, "cover") +
            "<h3>" +
            icon(c.icon) +
            " " +
            h(c.name) +
            "</h3><p>" +
            h(c.items.slice(0, 3).join(", ")) +
            "</p>" +
            link(
              path("providers", { cat: c.id }),
              "Keşfet",
              "soft",
              "arrow-right",
            ),
        ),
      )
      .join(""),
  ) +
  '<h2 class="space" id="listings">Hizmet İlanları</h2>' +
  demo() +
  grid(db.services.filter(live).map(serviceCard).join(""));
const urgentNote = () =>
  '<p class="note">Varış süresi garanti edilmez. Kamu acil yardım hizmetlerinin alternatifi değildir.</p>';
routes.providers = () => {
  let q = norm(
      (en() &&
        Object.keys(translations).find(
          (x) => norm(translations[x]) === norm(param("q")),
        )) ||
        param("q"),
    )
      .replace(/klima (tamir.*|ariza.*)|ac repair/, "klima")
      .replace("cleaning", "temiz")
      .replace("moving", "nakliye")
      .replace("elektrik arizasi", "elektrik")
      .replace("su tesisati arizasi", "tesisat"),
    cat = get("categories", param("cat")),
    city = param("city"),
    urgent = param("urgent");
  let match = (x) => !q || norm(x).includes(q);
  let list = db.providers.filter(
    (p) =>
      visible(p) &&
      (!cat || cat.id === p.cat || p.cats?.includes(cat.id)) &&
      (!cities.includes(city) || p.areas.includes(city)) &&
      p.price >= +param("min") &&
      (!param("max") || +p.price <= +param("max")) &&
      +average(p.id) >= +param("rating") &&
      (!param("verified") || p.verified) &&
      (!param("available") || p.available) &&
      (!urgent || (p.urgent && p.available)) &&
      p.years >= +param("years") &&
      p.lang.includes(param("lang")) &&
      match(
        [
          p.name,
          category(p).name,
          specialty(p),
          ...servicesOf(p.id).map((s) => s.title),
        ].join(" "),
      ),
  );
  let sort = param("sort");
  if (sort === "new")
    list.sort(
      (a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || "") ||
        db.providers.indexOf(b) - db.providers.indexOf(a),
    );
  else
    list.sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : sort === "rating"
            ? average(b.id) - average(a.id)
            : Number(b.available) - Number(a.available),
    );
  let numeric = (k, l) =>
    field(k, l, param(k), "number", 'optional min="0" step="any"');
  let filters =
    field("q", "Ara", param("q"), "search", 'optional list="suggestions"') +
    suggestions() +
    select(
      "cat",
      "Hizmet kategorisi",
      [["", "Tümü"], ...catOptions()],
      param("cat"),
    ) +
    select("city", "Bölge", allCities, city) +
    numeric("min", "Min ₺") +
    numeric("max", "Max ₺") +
    select("rating", "Puan", [0, 3, 4, 4.5, 5], param("rating")) +
    numeric("years", "Deneyim (yıl)") +
    select("lang", "Dil", [["", "Tümü"], "TR", "EN"], param("lang")) +
    check("verified", "Doğrulanmış profil", param("verified")) +
    check("available", "Müsait", param("available")) +
    check("urgent", "Acil hizmet", urgent) +
    submit("Filtrele") +
    link("providers.html", "Temizle");
  let results = db.services.filter(
    (s) =>
      live(s) &&
      +s.price >= +param("min") &&
      (!param("max") || +s.price <= +param("max")) &&
      (!cat || s.cat === cat.id) &&
      list.some((p) => p.id === s.provider) &&
      (match(s.item) || match(s.title) || match(category(s).name)),
  );
  if (["low", "high"].includes(sort))
    results.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  return `<div class="between"><h1>${h(urgent ? "Acil Hizmet Bul" : cat?.name || "Hizmet Verenler")}</h1>${link(path("create-request", { city, cat: cat?.id || "", urgent, item: param("q") }), "Ücretsiz Teklif Al", "btn")}</div>${demo()}${urgent ? urgentNote() : ""}${cat ? row(cat.items.map((x) => link(path("providers", { cat: cat.id, q: x, city }), x, "soft")).join("")) : ""}<div class="layout"><aside><details ${innerWidth > 760 ? "open" : ""}><summary>Filtreler</summary><form id="filters">${filters}</form></details></aside><div><div class="between"><strong>${list.length} ${t("sonuç", "results")}</strong>${select(
    "sort",
    "Sıralama",
    [
      ["", "Önerilenler"],
      ["rating", "En yüksek puan"],
      ["low", "En düşük fiyat"],
      ["high", "En yüksek fiyat"],
      ["new", "En yeni üyeler"],
    ],
    sort,
    'form="filters"',
  )}</div>${list.length ? grid(list.map(providerCard).join("")) : box("<p>Sonuç bulunamadı.</p>" + link("providers.html", "Temizle", "soft"))}<h2 class="space">Hizmet İlanları</h2>${grid(results.map(serviceCard).join(""))}</div></div>`;
};
document.addEventListener("change", (e) => {
  if (e.target.name === "sort") $("#filters").requestSubmit();
});
function profileView(s) {
  let p = pro(s ? s.provider : id);
  if (!visible(p) || (s && !live(s))) return routes["404"]();
  let k = p.id,
    items = servicesOf(k),
    digital = s?.cat === "categories5";
  return (
    demo() +
    `<div class="layout detail"><div>${pic(s?.pic ?? p.pic, s?.title || p.name, "banner")}<h1>${h(s?.title || p.name)} ${verified(p)}</h1>${row(avatar(k) + link(profile(k), p.name) + rate(p) + availability(p))}
 <p>${h(specialty(p))}</p><p>${h(p.areas.join(", "))} · ${h(p.years)} ${t("yıl deneyim", "years experience")} · ${h(p.lang)}</p>
 ${s ? `<h3>${h(s.duration)}</h3><p>${h(s.description)}</p><b>Dahil olanlar</b><p>${h(s.included)}</p><b>Ek hizmetler</b><p>${h(s.extra)}</p>` : `<h3>Hakkında</h3><p>${h(p.about)}</p><p>${h(p.hours || "09.00 – 18.00")} · ${completed(k).length + reviews(k).filter((r) => r.owner === "sample").length} ${t("tamamlanan iş", "completed jobs")} · ${t("Yanıt süresi", "Response time")} ${k.startsWith("p") ? "~ 1 h" : "—"}</p><h3>Portföy</h3><div class="gallery">${[...(p.gallery || []), ...items.map((x) => x.pic)].map((x) => pic(x, p.name)).join("")}</div><h2 class="space">Hizmet İlanları</h2>${grid(items.map(serviceCard).join(""))}`}
 <h2 class="space">Müşteri Yorumları</h2>${breakdown(k)}${reviews(k).map(reviewCard).join("")}<h2 class="space">Sıkça Sorulan Sorular</h2>${faq("Nasıl iletişime geçebilirim?", "Mesaj Gönder ile işin ayrıntılarını paylaşabilirsin.") + faq("Hangi bölgelerde çalışıyor?", p.areas.join(", "))}</div>
 <aside>${box(`<div class="stack"><h2>${money(s?.price || p.price)}+</h2>${digital ? "<p>Basic · Standard ×1,5 · Premium ×2</p>" : "<p>Fiyat konuma ve iş detaylarına göre değişebilir.</p>"}${contact(p, s)}${btn("book", "Rezervasyon Talep Et", s?.id || k)}${heart(s?.id || k)}${btn("share", "Profili Paylaş", k, "plain", "share-2")}${btn("report", "Profili Bildir", k, "plain", "flag")}</div>`)}</aside></div>`
  );
}
routes["provider-profile"] = () => profileView();
routes["service-detail"] = () =>
  get("services", id) ? profileView(get("services", id)) : routes["404"]();
actions.share = async (k) => {
  let url = new URL(profile(k), location.href).href;
  try {
    await navigator.clipboard.writeText(url);
    toast("Kopyalandı");
  } catch {
    modal("Profili Paylaş", h(url));
  }
};
