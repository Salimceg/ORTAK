const h = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (name) => (name ? '<i data-lucide="' + name + '"></i>' : "");
const path = (key, data = {}) => key + ".html?" + new URLSearchParams(data);
const link = (url, label, cls = "", ico = "") =>
  `<a href="${h(url)}" class="${cls}">${icon(ico)}${h(label)}</a>`;
const btn = (a, label, v = "", cls = "btn", ico = "") =>
  `<button type="button" class="${cls}" data-action="${a}" data-id="${h(v)}" aria-label="${h(label || ico)}">${icon(ico)}${h(label)}</button>`;
const submit = (label, ico = "") =>
  `<button class="btn">${icon(ico)}${h(label)}</button>`;
const pic = (x, alt, cls = "") =>
  `<img loading="lazy" class="${cls}" src="${h(/^data:image\/(jpeg|png|webp);base64,/.test(x) ? x : "assets/images/" + (x ?? 0) + ".jpg")}" alt="${h(alt)}">`;
const field = (name, label, value = "", type = "text", extra = "") =>
  `<label>${h(label)}<input name="${name}" type="${type}" value="${h(value)}" ${extra.includes("optional") ? "" : "required"} ${extra} ${type === "text" ? 'maxlength="160" pattern=".*\\S.*"' : ""}></label>`;
const area = (name, label, value = "") =>
  `<label>${h(label)}<textarea required name="${name}" maxlength="1200">${h(value)}</textarea></label>`;
const opts = (items, v) =>
  items
    .map((x) => {
      let [k, l] = Array.isArray(x) ? x : [x, x];
      return `<option value="${h(k)}" ${k == v ? "selected" : ""}>${h(l)}</option>`;
    })
    .join("");
const select = (name, label, items, v, extra = "") =>
  `<label>${h(label)}<select name="${name}" ${extra}>${opts(items, v)}</select></label>`;
const check = (name, label, yes) =>
  `<label class="row"><input type="checkbox" name="${name}" ${yes ? "checked" : ""}>${h(label)}</label>`;
const file = (name, label) =>
  `<label>${label}<input type="file" accept="image/jpeg,image/png,image/webp" name="${name}"></label>`;
const box = (body) => "<article>" + body + "</article>",
  grid = (body) => '<div class="grid">' + (body || empty()) + "</div>",
  row = (body) => '<div class="row">' + body + "</div>",
  empty = () => "<p>Henüz kayıt yok.</p>";
const demo = () =>
  `<p class="note">${t("Demo • Profiller, doğrulamalar ve yorumlar kurgusaldır. Gerçek kişisel bilgi girmeyin.", "Demo • Fictional profiles, badges and reviews. Please use fictional information.")}</p>`;
const catOptions = () => db.categories.map((c) => [c.id, c.name]),
  category = (x) => get("categories", x.cat),
  pro = (k) => get("providers", k),
  person = (k) => get("users", k)?.name || "Demo";
const money = (n, c = "TRY") =>
  Number(n).toLocaleString(en() ? "en" : "tr", {
    style: "currency",
    currency: c,
    maximumFractionDigits: 2,
  });
const avatar = (k) =>
  pro(k) || get("users", k)?.photo
    ? pic(
        pro(k)?.photo ||
          get("users", k)?.photo ||
          (/^p[0-9]+$/.test(k) ? k : pro(k)?.pic),
        person(k),
        "avatar",
      )
    : '<span class="avatar">' + h(person(k)[0]) + "</span>";
const panel = (tab = "", r = role) => path(r + "-dashboard", { tab });
function paint() {
  translate();
  lucide.createIcons();
}
function modal(title, html, fn, label = "Kaydet") {
  dialog.innerHTML =
    btn("close", "Kapat", "", "close", "x") +
    "<h2>" +
    h(title) +
    "</h2>" +
    (fn ? "<form>" + html + submit(label) + "</form>" : html);
  if (fn)
    dialog.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      let data = await readForm(e.target);
      if (data) fn(data);
    };
  dialog.showModal();
  paint();
}
async function readForm(form) {
  let data = {};
  for (let [k, v] of new FormData(form)) {
    if (v instanceof File) {
      if (!v.name) continue;
      if (
        !["image/jpeg", "image/webp", "image/png"].includes(v.type) ||
        v.size > 4000000
      )
        return alert("PNG, JPEG veya WebP • en fazla 4 MB");
      try {
        let im = await createImageBitmap(v),
          canvas = document.createElement("canvas"),
          s = Math.min(1, 720 / Math.max(im.width, im.height));
        canvas.width = im.width * s;
        canvas.height = im.height * s;
        canvas
          .getContext("2d")
          .drawImage(im, 0, 0, canvas.width, canvas.height);
        v = canvas.toDataURL("image/jpeg", 0.72);
      } catch {
        return alert("Görsel okunamadı");
      }
    } else if (!v.trim() && form.elements.namedItem(k)?.required)
      return alert("Lütfen alanları doldurun.");
    data[k] = v.trim();
  }
  return data;
}
actions.close = () => dialog.close();
let timer;
function toast(text) {
  $("#toast").textContent = trText(text);
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").textContent = ""), 2400);
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("[data-action]");
  if (b) actions[b.dataset.action](b.dataset.id, b);
});
const logo =
  '<a class="brand" href="index.html"><img src="assets/logo/ada.svg" alt="">AdaHizmet</a>';
function shell() {
  document.documentElement.lang = db.lang;
  let nav = [
    "index",
    "services",
    "providers",
    "job-opportunities",
    "index.html#how",
  ]
    .map((p, i) =>
      link(
        i === 4 ? p : p + ".html",
        [
          "Ana Sayfa",
          "Hizmetler",
          "Hizmet Verenler",
          "İş Fırsatları",
          "Nasıl Çalışır?",
        ][i],
        p === page ? "active" : "",
      ),
    )
    .join("");
  let login =
    link("login.html", "Giriş Yap") + link("register.html", "Kayıt Ol");
  let give = link("onboarding.html", "Hizmet Ver", "btn", "plus");
  let account = user
    ? link(panel(), "Panelim") +
      link("login.html", "Hesap Değiştir") +
      btn("logout", "Çıkış Yap", "", "plain")
    : login;
  $("header").innerHTML =
    `<div class="wrap bar">${logo}<nav>${nav}</nav><div class="tools">${btn("lang", en() ? "EN" : "TR", "", "plain", "globe")}${user ? `<a href="messages.html" aria-label="Mesajlar" class="${db.messages.some((m) => m.to === user.id && !m.read) ? "dot" : ""}">${icon("message-circle")}</a><a href="${panel("notifications")}" class="${db.notifications.some((n) => n.owner === user.id && !n.read) ? "dot" : ""}" aria-label="Bildirimler">${icon("bell")}</a>${btn("account", "", "", "plain", "circle-user")}` : login}${give}</div>${btn("menu", "", "", "mobile plain", "menu")}</div>`;
  $("footer").innerHTML =
    '<div class="wrap">' +
    logo +
    row(
      [
        "about",
        "contact",
        "services",
        "onboarding",
        "index.html#faq",
        "terms",
        "privacy",
        "cookies",
        "pricing",
      ]
        .map((p, i) =>
          link(
            i === 4 ? p : p + ".html",
            [
              "Hakkımızda",
              "İletişim",
              "Hizmetler",
              "Hizmet Veren Ol",
              "Yardım Merkezi",
              "Kullanım Koşulları",
              "Gizlilik Politikası",
              "Çerez Politikası",
              "Üyelik Planları",
            ][i],
          ),
        )
        .join(""),
    ) +
    social() +
    demo() +
    '</div><div class="bottom">' +
    [
      ["index.html", "Ana Sayfa", "house"],
      ["providers.html", "Keşfet", "search"],
      ["create-request.html", "Teklif Al", "plus-circle"],
      ["favorites.html", "Favoriler", "heart"],
      [user ? panel() : "login.html", "Hesap", "user"],
    ]
      .map(([url, l, i]) => link(url, l, "", i))
      .join("") +
    "</div>";
  if (user) {
    let b = $("[data-action=account]");
    b.innerHTML = avatar(user.id);
    b.setAttribute("aria-label", "Panelim");
  }
  actions.menu = () =>
    modal(
      "AdaHizmet",
      '<div class="stack">' +
        nav +
        account +
        give +
        btn("lang", "TR / EN") +
        "</div>",
    );
  actions.account = () =>
    modal(
      user.name,
      '<div class="stack">' +
        account +
        link("favorites.html", "Favorilerim") +
        link(panel("notifications"), "Bildirimler") +
        "</div>",
    );
}
function social() {
  const url = encodeURIComponent(new URL("index.html", location.href).href);
  return row(
    "<span>" +
      t("Paylaş", "Share") +
      "</span>" +
      link("https://www.facebook.com/sharer/sharer.php?u=" + url, "Facebook") +
      link(
        "https://www.linkedin.com/sharing/share-offsite/?url=" + url,
        "LinkedIn",
      ) +
      link("https://twitter.com/intent/tweet?url=" + url, "X"),
  );
}
