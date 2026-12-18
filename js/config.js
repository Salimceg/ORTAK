const cities = "Gazimağusa Lefkoşa Girne İskele Güzelyurt Lefke".split(" "),
  allCities = ["Tüm KKTC", ...cities],
  currencies = ["TRY", "GBP", "EUR"];
const plans = ["Free", "Professional", "Business"].map((name, i) => ({
  name,
  id: "plan" + i,
  price: [0, 399, 899][i],
  description: [
    "Profil, ilan, iş fırsatları, teklif ve mesajlar",
    "Öne çıkarılan profil, istatistikler, geniş portföy, filtre ve bildirimler",
    "Kurumsal profil, ekip yönetimi, raporlar, çoklu bölge ve destek",
  ][i],
}));
const page = location.pathname.split("/").pop().split(".")[0] || "index",
  params = new URLSearchParams(location.search),
  param = (k) => params.get(k) || "",
  id = param("id");
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s)),
  main = $("main"),
  dialog = $("dialog");
const today = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
const actions = {},
  routes = {};
let db, user, role;
