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
<h1>${t("KKTC'de ihtiyacın olan<br> hizmeti <em>kolayca bul.</em>", "Find the service you need<br> <em>in North Cyprus.</em>")}</h1>
<p>${t("Güvenilir hizmet verenleri keşfet, ücretsiz teklif al, fiyatları karşılaştır ve sana en uygun profesyoneli seç.", "Explore local professionals, get free quotes, compare prices and choose the right person for your job.")}</p>
<form class="search" action="providers.html"><label>${icon("search")}<input name="q" aria-label="Hizmet" list="suggestions" placeholder="${t("Örneğin: Klima tamiri, ev temizliği, nakliye...", "Try AC repair, cleaning, moving...")}"></label>${suggestions()}<label>${icon("map-pin")}<select name="city" aria-label="Bölge">${opts(allCities, cities[0])}</select></label>${submit("Hizmet Bul")}</form>
<div class="chips">${["Klima Tamiri", ...popular.slice(1, 5)].map((x) => link(findUrl(x), x)).join("")}</div>
<div class="quick">${link("create-request.html", "Ücretsiz Teklif Al", "", "clipboard-list")}${link("providers.html?urgent=on", "Acil Hizmet Bul", "", "zap")}</div></div></section>
<div class="wrap home"><section><div class="between"><h2>Popüler Hizmetler</h2>${link("services.html", "Tüm hizmetler", "more", "arrow-right")}</div>
<div class="popular">${popular.map((x, i) => `<a href="${h(findUrl(x))}">${pic(i, x)}<strong>${x}${icon("arrow-up-right")}</strong></a>`).join("")}</div></section>

<section id="how"><h2>Nasıl Çalışır?</h2>${grid(["Talep oluştur", "Teklifleri karşılaştır", "Profesyonelini seç"].map((l, i) => '<div class="step">' + icon(["clipboard-list", "messages-square", "handshake"][i]) + l + "</div>").join(""))}</section>
<div class="trust">${["Doğrulanmış profesyoneller", "Ücretsiz teklif oluşturma", "Şeffaf fiyatlandırma", "Gerçek müşteri değerlendirmeleri", "Yerel hizmet verenler"].map((x, i) => "<span>" + icon(["badge-check", "clipboard-check", "wallet", "star", "map-pin"][i]) + x + "</span>").join("")}</div>${demo()}
<section><h2>Öne Çıkan Hizmet Verenler</h2>${grid(
    db.providers
      .filter((p) => !get("users", p.id).blocked)
      .slice(0, 3)
      .map((p) => providerCard(p))
      .join(""),
  )}</section>
<section><h2>Bölgenizde Hizmet Bulun</h2>${row(cities.map((x) => link(findUrl("", x), x, "soft", "map-pin")).join(""))}</section>
<section class="cta"><h2>Yeteneklerini kazanca dönüştür.</h2><p>KKTC'nin her bölgesinden yeni müşterilere ulaş, hizmetlerini paylaş ve işini büyüt.</p>${link("onboarding.html", "Ücretsiz Hizmet Veren Ol", "btn")}</section>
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
