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
const quoteUrl = () =>
  user && role !== "admin"
    ? "create-request.html"
    : path("login", { next: "create-request.html" });
const listingsUrl = "services.html#listings";
const pathLink = (url, ico, title, desc) =>
  `<a class="path" href="${h(url)}"><span class="path-title">${icon(ico)}${title}${icon("arrow-right")}</span><span class="path-desc">${desc}</span></a>`;
const steps = (items) =>
  `<ol class="steps">${items.map(([b, x]) => `<li><span><b>${b}</b> ${x}</span></li>`).join("")}</ol>`;
routes.index =
  () => `<section class="hero"><img class="scene" src="assets/images/hero.jpg" alt="Müşterisiyle görüşen usta"><div class="wrap">
<h1>${t("Hangi hizmete<br> ihtiyacın var?", "What service<br> do you need?")}</h1>
<p>${t("KKTC'de bölgendeki uzmanları bul ya da ihtiyacını anlatıp ücretsiz teklif al.", "Find local professionals across North Cyprus or describe your job to get free quotes.")}</p>
<form class="search" action="providers.html" role="search"><label>${icon("search")}<input name="q" aria-label="Hizmet" list="suggestions" placeholder="${t("Örneğin: Klima tamiri, ev temizliği, nakliye...", "Try AC repair, cleaning, moving...")}"></label>${suggestions()}<label>${icon("map-pin")}<select name="city" aria-label="Bölge">${opts(allCities, allCities[0])}</select></label>${submit("Hizmet Bul")}</form>
<div class="paths">
${pathLink(quoteUrl(), "clipboard-list", t("Teklif al", "Get quotes"), t("İhtiyacını anlat, gelen teklifleri yan yana karşılaştır.", "Describe the job and compare the quotes side by side."))}
${pathLink(listingsUrl, "calendar-check", t("Fiyatı belli ilanlar", "Fixed-price listings"), t("İlanı incele, doğrudan rezervasyon iste.", "Pick a listing and request a booking directly."))}
</div></div></section>
<div class="wrap home"><section class="assure-band" aria-labelledby="trust-title"><h2 id="trust-title" class="sr">${t("Güven nasıl işler", "How trust works")}</h2><ul class="assure">
<li>${icon("eye-off")}<span><b>${t("Adresin gizli kalır.", "Your address stays private.")}</b> ${t("Yalnızca seçtiğin hizmet veren görür.", "Only the professional you choose sees it.")}</span></li>
<li>${icon("star")}<span><b>${t("Yorumlar işe bağlı.", "Reviews are tied to jobs.")}</b> ${t("Değerlendirme, tamamlanan işin ardından dört başlıkta yapılır.", "Ratings come after a completed job, in four categories.")}</span></li>
<li>${icon("info")}<span><b>${t("Rozetler demo.", "Badges are demo only.")}</b> ${t("Profil incelemesi kimlik doğrulaması değildir.", "Profile review is not identity verification.")}</span></li>
</ul></section>
<section><div class="between"><h2>Popüler Hizmetler</h2>${link("services.html", "Tüm hizmetler", "more", "arrow-right")}</div>
<div class="popular">${popular.map((x, i) => `<a href="${h(findUrl(x))}">${pic(i, x)}<strong>${x}${icon("arrow-up-right")}</strong></a>`).join("")}</div></section>

<section id="how"><h2>Nasıl Çalışır?</h2><div class="tracks">
<div class="track"><h3>${icon("clipboard-list")}${t("Teklif alarak", "By getting quotes")}</h3>${steps([
    [t("Talebini oluştur.", "Create a request."), t("İşi, bölgeyi ve bütçeni yaz.", "Describe the job, area and budget.")],
    [t("Teklifleri karşılaştır.", "Compare quotes."), t("Fiyat, puan ve yorumları yan yana gör.", "See prices, ratings and reviews side by side.")],
    [t("Birini seç.", "Pick one."), t("Kabul ettiğin teklif işi başlatır, diğerleri “seçilmedi” olarak kapanır.", "The quote you accept starts the job; the others close as “not selected”.")],
  ])}</div>
<div class="track"><h3>${icon("calendar-check")}${t("Fiyatı belli ilandan", "From a fixed-price listing")}</h3>${steps([
    [t("İlanı incele.", "Review the listing."), t("Fiyat ve yorumlar ilanda yazar.", "Price and reviews are on the listing.")],
    [t("Rezervasyon iste.", "Request a booking."), t("Tarihi seç, işini kısaca anlat.", "Pick a date and describe the job briefly.")],
    [t("Onayı bekle.", "Wait for approval."), t("Hizmet veren isteği onaylar ya da reddeder.", "The professional approves or declines the request.")],
  ])}</div>
</div></section>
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
    .join("")}</section>
<section class="cta"><h2>${t("İhtiyacını anlat, teklifler sana gelsin.", "Describe the job and let the quotes come to you.")}</h2><p>${t("Ya da fiyatı belli bir ilandan doğrudan rezervasyon iste.", "Or request a booking straight from a fixed-price listing.")}</p><div class="home-actions">${link(quoteUrl(), t("Teklif Al", "Get quotes"), "btn", "clipboard-list")}${link(listingsUrl, t("İlanlara göz at", "Browse listings"), "soft", "calendar-check")}</div></section></div>`;
