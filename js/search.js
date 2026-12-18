const popular = [
  "Klima Servisi",
  "Ev Temizliği",
  "Elektrikçi",
  "Nakliye",
  "Boya Badana",
  "Dijital Hizmetler",
];
const faq = (q, a) =>
  `<details><summary>${h(q)}</summary><p>${h(a)}</p></details>`;
const findUrl = (q, city = "") => path("providers", { q, city });
const norm = (x) =>
  String(x)
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
function suggestions() {
  return (
    '<datalist id="suggestions">' +
    opts([
      ...new Set([
        "Klima Tamiri",
        ...db.categories.flatMap((c) => [c.name, ...c.items]),
      ]),
    ]) +
    "</datalist>"
  );
}
routes.index =
  () => `<section class="hero"><img class="scene" src="assets/images/hero.jpg" alt="Müşterisiyle görüşen usta"><div class="wrap">
<div class="eyebrow">${icon("map-pin")} ${t("KKTC'NİN YEREL HİZMET PAZARYERİ", "NORTH CYPRUS SERVICE MARKETPLACE")}</div>
<h1>${t("Hangi hizmete<br> ihtiyacın var?", "What service<br> do you need?")}</h1>
<p>${t("Bölgendeki uzmanları bul veya ihtiyacını anlatıp ücretsiz teklif al.", "Explore local professionals or describe your job to get free quotes.")}</p>
<div class="home-actions">
<button type="button" class="btn" data-action="openSearch" aria-controls="home-search" aria-expanded="false">${icon("search")}${t("Hizmet Ara", "Find services")}</button>
${link(user && role !== "admin" ? "create-request.html" : path("login", { next: "create-request.html" }), t("Teklif Al", "Get quotes"), "quote-choice", "clipboard-list")}
</div>
<div id="home-search" hidden><form class="search" action="providers.html"><label>${icon("search")}<input name="q" aria-label="Hizmet" list="suggestions" placeholder="${t("Örneğin: Klima tamiri, ev temizliği, nakliye...", "Try AC repair, cleaning, moving...")}"></label>${suggestions()}<label>${icon("map-pin")}<select name="city" aria-label="Bölge">${opts(allCities, cities[0])}</select></label>${submit("Hizmet Bul")}</form></div></div></section>
<div class="wrap home"><section><div class="between"><h2>Popüler Hizmetler</h2>${link("services.html", "Tüm hizmetler", "more", "arrow-right")}</div>
<div class="popular">${popular.map((x, i) => `<a href="${h(findUrl(x))}">${pic(i, x)}<strong>${x}${icon("arrow-up-right")}</strong></a>`).join("")}</div></section>

<section id="how"><h2>Nasıl Çalışır?</h2>${grid(["Talep oluştur", "Teklifleri karşılaştır", "Profesyonelini seç"].map((l, i) => '<div class="step">' + icon(["clipboard-list", "messages-square", "handshake"][i]) + l + "</div>").join(""))}</section>
<section id="faq"><h2>Sıkça Sorulan Sorular</h2>${[
    [
      "AdaHizmet nedir?",
      "KKTC’de müşterilerle yerel profesyonelleri buluşturan bir hizmet pazaryeridir.",
    ],
    [
      "Hizmet talebi oluşturmak ücretli mi?",
      "Hayır, talep oluşturmak ücretsizdir.",
    ],
    [
      "Nasıl teklif alabilirim?",
      "Ücretsiz Teklif Al ile talep oluştur. Gelen teklifleri panelinde karşılaştır.",
    ],
    [
      "Hizmet verenler nasıl doğrulanıyor?",
      "Demo rozetleri örnektir. Gerçek belge kontrolü yapılmaz.",
    ],
    [
      "Nasıl hizmet veren olabilirim?",
      "Hizmet Ver ile uzmanlık ve bölge bilgilerini ekle.",
    ],
    [
      "Hizmet ücretlerini kim belirliyor?",
      "Fiyatı hizmet veren belirler. Kapsam ve konum fiyatı etkileyebilir.",
    ],
    [
      "Bir sorun yaşarsam ne yapmalıyım?",
      "Profil veya yorumdaki bildir düğmesiyle yönetime ilet.",
    ],
  ]
    .map((x) => faq(...x))
    .join("")}</section></div>`;


actions.openSearch = (_id, button) => {
  const panel = document.getElementById("home-search");
  panel.hidden = !panel.hidden;
  button.setAttribute("aria-expanded", String(!panel.hidden));
  if (!panel.hidden) panel.querySelector("input").focus();
};
