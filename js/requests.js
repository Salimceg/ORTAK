const job = (k) => get("requests", k) || get("bookings", k);
const openJob = (j) => ["Açık", "Teklif Alınıyor"].includes(j.status);
const opportunity = (j, p) =>
  openJob(j) &&
  j.owner !== p.id &&
  (!j.target || j.target === p.id) &&
  p.areas.includes(j.city);
const opportunities = () =>
  db.requests.filter((j) =>
    role === "provider"
      ? opportunity(j, pro(user.id))
      : openJob(j) && !j.target,
  );
const categoryFields = (d) =>
  select("cat", "Ana kategori", catOptions(), d.cat) +
  select(
    "item",
    "Alt kategori",
    (category(d) || db.categories[0]).items,
    d.item,
  );
document.addEventListener("change", (e) => {
  let f = e.target.form;
  if (
    e.target.name === "cat" &&
    f?.elements.namedItem("item")?.tagName === "SELECT"
  )
    f.elements.namedItem("item").innerHTML = opts(
      get("categories", e.target.value).items,
    );
  if (e.target.tagName === "SELECT") translate();
});
const questionLabels = (d) =>
  d.item === "Klima Servisi"
    ? [
        "Klima markası",
        "Klima sayısı",
        "Bakım mı, tamir mi?",
        "Arıza açıklaması",
      ]
    : d.item === "Ev Temizliği"
      ? ["Oda sayısı", "Evin büyüklüğü (m²)", "Banyo sayısı", "Temizlik türü"]
      : d.cat === "categories2"
        ? [
            "Başlangıç bölgesi",
            "Varış bölgesi",
            "Eşya miktarı",
            "Kat bilgisi",
            "Asansör durumu",
          ]
        : [
            [
              "Alan büyüklüğü",
              "İşin kapsamı",
              "",
              "Alan büyüklüğü",
              "Ders seviyesi",
              "Teslim formatı",
              "Araç modeli",
              "Katılımcı sayısı",
              "Tahmini süre",
            ][db.categories.indexOf(category(d))] || "İşin kapsamı",
          ];
const questions = (d) =>
  Object.fromEntries(questionLabels(d).map((l, i) => ["q" + i, l]));
const dateField = (k, l, v) => field(k, l, v, "date", 'min="' + today() + '"');
routes["create-request"] = () => {
  if (!user || role === "admin") return gate();
  let old = get("requests", id);
  if (old && (old.owner !== user.id || !openJob(old))) return routes["404"]();
  let target = pro(param("target")),
    item = param("item")
      .replace("Klima Tamiri", "Klima Servisi")
      .replace(/^Nakliye$/, "Evden Eve Nakliyat");
  if (target?.id === user.id)
    return narrow(
      "<p>Kendine talep gönderemezsin.</p>" +
        link("providers.html", "Hizmet Verenler", "btn"),
    );
  let d = old
    ? { ...old }
    : {
        target: target?.id,
        cat:
          get("categories", param("cat"))?.id ||
          db.categories.find((x) => x.items.includes(item))?.id ||
          (param("item") === "Dijital Hizmetler"
            ? "categories5"
            : "categories1"),
        item,
        city: target?.city || param("city") || user.city,
        urgent: !!param("urgent"),
      };
  return wizard(
    [
      "Hizmet seçimi",
      "Hizmet detayları",
      "Konum",
      "Tarih ve aciliyet",
      "Bütçe",
      "Talebi kontrol et",
    ],
    [
      () =>
        categoryFields(d) +
        (d.target ? "<b>" + h(person(d.target)) + "</b>" : ""),
      () =>
        field("title", "Hizmet başlığı", d.title || d.item) +
        area("description", "Hizmet açıklaması", d.description) +
        file("photo", "Fotoğraf") +
        Object.entries(questions(d))
          .map(([k, l]) =>
            l === "Bakım mı, tamir mi?"
              ? select(k, l, ["Tamir", "Bakım"], d[k])
              : /sayısı|büyüklüğü \(m/.test(l)
                ? number(k, l, d[k], l === "Banyo sayısı" ? 0 : 1)
                : field(k, l, d[k]),
          )
          .join(""),
      () =>
        select(
          "city",
          "İlçe",
          d.target ? pro(d.target).areas : cities,
          d.city,
        ) +
        field("area", "Mahalle veya bölge", d.area) +
        field("address", "Yaklaşık adres (kurgusal)", d.address) +
        "<small>Adres yalnızca seçtiğin hizmet verene gösterilir.</small>",
      () =>
        select(
          "when",
          "Tarih",
          [
            "Bugün",
            "Yarın",
            "Bu hafta",
            "Belirli bir tarih",
            "Tarih konusunda esneğim",
          ],
          d.when,
        ) +
        '<div id="when"></div>' +
        check("urgent", "Acil hizmet", d.urgent) +
        urgentNote(),
      () =>
        select(
          "budget",
          "Bütçe",
          ["Teklif almak istiyorum", "Belirli bütçe", "Bütçe aralığı"],
          d.budget,
        ) + '<div id="budget" class="stack"></div>',
      () =>
        preview(d, {
          cat: "Kategori",
          item: "Hizmet",
          title: "Başlık",
          description: "Açıklama",
          photo: "Fotoğraf",
          ...questions(d),
          city: "İlçe",
          area: "Bölge",
          address: "Adres",
          when: "Tarih",
          requested: "Gün",
          urgent: "Acil",
          budget: "Bütçe",
          low: "Tutar",
          high: "Üst sınır",
          currency: "Para birimi",
        }),
    ],
    d,
    () => {
      if (d.when !== "Belirli bir tarih") d.requested = "";
      if (d.budget === "Teklif almak istiyorum") {
        d.low = "";
        d.currency = "";
      }
      if (d.budget !== "Bütçe aralığı") d.high = "";
      if (!d.high) d.high = "";
      let j = put("requests", {
        ...d,
        owner: user.id,
        status: "Açık",
        low: d.low || "",
        high: d.high || "",
        requested: d.requested || "",
      });
      db.offers
        .filter((o) => o.job === j.id && o.status === "Bekliyor")
        .forEach((o) => (o.status = "Güncellendi"));
      db.providers
        .filter((p) => opportunity(j, p))
        .forEach((p) => notify(p.id, j.title, "job-opportunities.html"));
      db.role = "customer";
      save(j.title);
      shell();
      modal(
        old ? "Talep güncellendi" : "Talep oluşturuldu",
        row(
          link(panel("requests", "customer"), "Taleplerim", "btn") +
            link("login.html", "Hesap Değiştir", "soft"),
        ),
      );
      dialog.onclose = () => go(panel("requests", "customer"));
    },
    old ? "Kaydet" : "Ücretsiz Talep Oluştur",
    (i, f) => {
      if (i === 3) {
        let x = f.elements.when;
        let draw = () => {
          $("#when").innerHTML =
            x.value === "Belirli bir tarih"
              ? dateField("requested", "Tarih", d.requested)
              : "";
          if (!$("#when").innerHTML) delete d.requested;
          translate();
        };
        x.onchange = draw;
        draw();
      }
      if (i === 4) {
        let x = f.elements.budget;
        let draw = () => {
          if (x.selectedIndex !== 2) delete d.high;
          if (!x.selectedIndex) {
            delete d.low;
            delete d.currency;
          }
          $("#budget").innerHTML = x.selectedIndex
            ? number("low", "Tutar", d.low) +
              (x.selectedIndex === 2
                ? number("high", "Üst sınır", d.high)
                : "") +
              select("currency", "Para birimi", currencies, d.currency)
            : "";
          translate();
        };
        x.onchange = draw;
        draw();
      }
    },
  );
};
function jobsView() {
  let list = opportunities().filter(
    (j) =>
      (!param("cat") || j.cat === param("cat")) &&
      (!cities.includes(param("city")) || j.city === param("city")) &&
      (!param("urgent") || j.urgent) &&
      norm(j.title).includes(norm(param("q"))),
  );
  return (
    (role === "provider"
      ? "<p>" + h(pro(user.id).areas.join(" · ")) + "</p>"
      : link("login.html", "Hizmet Veren", "btn")) +
    '<form class="row" action="job-opportunities.html">' +
    field("q", "Ara", param("q"), "search", "optional") +
    select("city", "Bölge", allCities, param("city")) +
    select("cat", "Kategori", [["", "Tümü"], ...catOptions()], param("cat")) +
    check("urgent", "Acil", param("urgent")) +
    submit("Filtrele") +
    "</form><hr>" +
    (list.map(jobCard).join("") || empty())
  );
}
routes["job-opportunities"] = () =>
  "<h1>İş Fırsatları</h1>" + demo() + jobsView();
function jobCard(j) {
  let own = user?.id === j.owner,
    assigned = user?.id === j.provider,
    k = j.id,
    waiting = j.status === "Bekliyor",
    active = ["Devam Ediyor", "Hizmet Veren Seçildi"].includes(j.status),
    offers = db.offers.filter((o) => o.job === k),
    pending = offers.filter((o) => o.status === "Bekliyor");
  let controls = "";
  if (own && openJob(j))
    controls += link(path("create-request", { id: k }), "Düzenle", "soft");
  if (own && (openJob(j) || waiting))
    controls += btn("cancel", "İptal Et", k, "danger");
  if (role === "provider" && opportunity(j, pro(user.id)))
    controls += pending.some((o) => o.provider === user.id)
      ? "<b>Teklif gönderildi</b>"
      : btn("offer", "Teklif Gönder", k);
  if (assigned && waiting)
    controls +=
      btn("approveBooking", "Onayla", k) + btn("cancel", "Reddet", k, "danger");
  if (assigned && j.status === "Hizmet Veren Seçildi")
    controls += btn("start", "İşe Başla", k);
  if (own && active)
    controls += btn("complete", "Tamamlandı Olarak İşaretle", k);
  if (own && j.status === "Tamamlandı" && !db.reviews.some((r) => r.job === k))
    controls += btn("review", "Değerlendir", k);
  if (j.provider && (own || assigned))
    controls +=
      link(profile(j.provider), person(j.provider), "soft") +
      link(
        path("messages", { id: own ? j.provider : j.owner, job: k }),
        "Mesaj Gönder",
        "soft",
      );
  return box(
    `<div class="between"><b>${h(j.status)}</b>${j.urgent ? '<b class="danger">Acil</b>' : ""}</div><h3>${h(j.title)}</h3><p>${h([j.city, j.area, (own || assigned) && j.address, j.date || j.requested || j.when, j.price ? money(j.price, j.currency) : [j.budget, j.low, j.high, j.low && j.currency].filter(Boolean).join(" ")].filter(Boolean).join(" · "))}</p><p>${h(j.description)}</p>${j.photo ? pic(j.photo, j.title, "cover") : ""}${Object.entries(
      questions(j),
    )
      .filter(([key]) => j[key])
      .map(([key, l]) => "<p>" + h(l) + " · " + h(j[key]) + "</p>")
      .join(
        "",
      )}${row(controls)}${own && offers.length ? "<hr><h3>Teklifleri karşılaştır</h3>" + grid(offers.map(offerCard).join("")) : ""}`,
  );
}
