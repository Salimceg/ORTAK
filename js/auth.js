const narrow = (body) => '<div class="narrow">' + box(body) + "</div>";
function signIn(k, r) {
  let account = get("users", k);
  if (!account || account.blocked) return toast("Hesap askıda");
  db.session = k;
  db.role = r || (k === "a" ? "admin" : pro(k) ? "provider" : "customer");
  for (let f of db.favorites) if (f.owner === "visitor") f.owner = k;
  let next = param("next");
  go(/^[a-z-]+\.html(\?.*)?$/.test(next) ? next : panel("", db.role), "Giriş");
}
actions.login = (k) => signIn(k);
actions.logout = () => {
  db.session = null;
  db.role = null;
  go("index.html");
};
actions.switch = () => {
  if (role === "customer" && !pro(user.id)) return go("onboarding.html");
  signIn(user.id, role === "customer" ? "provider" : "customer");
};
const needLogin = () =>
  path("login", { next: page + ".html" + location.search });
const gate = () =>
  narrow(
    "<h1>Giriş Yap</h1>" + demo() + link(needLogin(), "Demo hesabı seç", "btn"),
  );
routes.login = () =>
  narrow(
    `<h1>Giriş Yap</h1><p>Demo hesapları · Gerçek kimlik doğrulaması yapılmaz. Şifre gerekmez.</p><div class="stack">${btn("login", "Müşteri", "c", "btn", "user")}${btn("login", "Hizmet Veren", "p0", "soft", "briefcase")}${btn("login", "Admin", "a", "soft", "shield")}<hr>${select(
      "account",
      "Diğer demo hesapları",
      db.users.filter((x) => !x.blocked).map((x) => [x.id, x.name]),
    )}${btn("other", "Hesaba Geç")}${link("register.html", "Kayıt Ol")}</div>`,
  );
actions.other = () => signIn($("[name=account]").value);
function bindForm(fn, selector = "main form") {
  queueMicrotask(() => {
    let f = $(selector);
    if (f)
      f.onsubmit = async (e) => {
        e.preventDefault();
        let d = await readForm(f);
        if (d) fn(d, f);
      };
  });
}
routes.register = () => {
  bindForm((d) => {
    let u = put("users", { name: d.first + " " + d.last, city: d.city });
    db.session = u.id;
    db.role = "customer";
    go(
      d.type === "provider" ? "onboarding.html" : panel("", "customer"),
      "Kayıt",
    );
  });
  return narrow(
    "<h1>Kayıt Ol</h1>" +
      demo() +
      "<form>" +
      field("first", "Ad") +
      field("last", "Soyad") +
      field("email", "E-posta", "", "email") +
      field(
        "phone",
        "Telefon (+90 533 / 542)",
        "",
        "tel",
        'pattern="(\\+90|0)? *5[0-9]{2}( *[0-9]){7}" placeholder="+90 533 000 00 00"',
      ) +
      "<small>E-posta ve telefon kaydedilmez.</small>" +
      select("city", "Bölge", cities) +
      select(
        "type",
        "Hesap türü",
        [
          ["customer", "Hizmet Almak İstiyorum"],
          ["provider", "Hizmet Vermek İstiyorum"],
        ],
        param("type"),
      ) +
      submit("Kayıt Ol") +
      "</form>",
  );
};
function wizard(titles, steps, data, finish, label, setup = () => {}) {
  let i = 0;
  function show() {
    let last = i === steps.length - 1;
    $("#wizard").innerHTML =
      `<small>${i + 1} / ${steps.length}</small><progress max="${steps.length}" value="${i + 1}"></progress><h2>${titles[i]}</h2><form>${steps[i]()}<div class="between">${i ? btn("back", "Geri", "", "soft") : ""}${submit(last ? label : "Devam Et", "arrow-right")}</div></form>`;
    let f = $("#wizard form");
    setup(i, f);
    actions.back = () => {
      for (const element of f.elements) {
        if (element.name && element.type !== "file")
          data[element.name] =
            element.type === "checkbox" ? element.checked : element.value;
      }
      i--;
      show();
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      let d = await readForm(f);
      if (!d) return;
      f.querySelectorAll("input[type=checkbox]").forEach(
        (x) => (d[x.name] = x.checked),
      );
      if (d.high && +d.high < +d.low)
        return toast("Bütçe aralığını kontrol edin");
      Object.assign(data, d);
      if (last) return finish();
      i++;
      show();
      scrollTo(0, 0);
    };
    paint();
  }
  queueMicrotask(show);
  return narrow(demo() + '<div id="wizard"></div>');
}
const preview = (d, labels) =>
  Object.entries(labels)
    .filter(([k]) => d[k])
    .map(
      ([k, l]) =>
        `<div><b>${h(l)}</b><div>${String(d[k]).startsWith("data:image/") ? pic(d[k], l) : h(k === "cat" ? category(d)?.name : d[k] === true ? "Evet" : d[k])}</div></div>`,
    )
    .join("");
const number = (k, l, v = "", min = 1) =>
  field(k, l, v, "number", 'min="' + min + '" max="99999999"');
routes.onboarding = () => {
  if (!user || role === "admin")
    return narrow(
      "<h1>Hizmet Ver</h1>" +
        demo() +
        row(
          link("register.html?type=provider", "Kayıt Ol", "btn") +
            link(needLogin(), "Giriş Yap", "soft"),
        ),
    );
  if (pro(user.id))
    return narrow(
      "<h1>Hizmet Ver</h1>" +
        (role === "provider"
          ? link(panel("services"), "Hizmet İlanlarım", "btn")
          : btn("switch", "Hizmet Veren Paneli")),
    );
  let d = { name: user.name, city: user.city };
  return wizard(
    [
      "İşletme bilgileri",
      "Hizmet kategorileri",
      "Bölgeler",
      "Deneyim",
      "Hizmet fiyatları",
      "Profil ve portföy",
      "Doğrulama",
      "Profil önizleme",
    ],
    [
      () =>
        field("name", "Ad veya işletme", d.name) +
        select(
          "type",
          "Hesap türü",
          [
            "Bireysel",
            "Freelancer",
            "Profesyonel usta",
            "İşletme",
            "Hizmet şirketi",
          ],
          d.type,
        ),
      () =>
        select("cat", "Ana kategori", catOptions(), d.cat) +
        select("second", "Ek kategori", [["", "—"], ...catOptions()], d.second),
      () =>
        select("city", "Bölge", cities, d.city) +
        select("other", "Ek bölge", ["", ...cities], d.other),
      () =>
        number("years", "Deneyim (yıl)", d.years, 0) +
        area("about", "Hakkında", d.about) +
        select("lang", "Dil", ["TR", "TR, EN", "EN"], d.lang) +
        field("hours", "Çalışma saatleri", d.hours || "09.00 – 18.00"),
      () => number("price", "Başlangıç fiyatı ₺", d.price),
      () => file("photo", "Profil fotoğrafı") + file("portfolio", "Portföy"),
      () =>
        "<p>Kimlik ve mesleki yeterlilik doğrulanmadı. Belge yüklemeyin. Çalışmaya başlamadan önce gerekli çalışma izinlerini ve mesleki yeterlilik şartlarını ilgili kurumdan kontrol edin.</p>" +
        check("verify", "Demo incelemesi iste", d.verify),
      () =>
        preview(d, {
          name: "Ad",
          type: "Tür",
          cat: "Hizmet",
          city: "Bölge",
          other: "Ek bölge",
          years: "Deneyim",
          about: "Hakkında",
          lang: "Dil",
          hours: "Çalışma saatleri",
          price: "₺",
          photo: "Profil",
          portfolio: "Portföy",
          verify: "Demo incelemesi",
        }),
    ],
    d,
    () => {
      Object.assign(user, { name: d.name, city: d.city });
      put("providers", {
        ...d,
        id: user.id,
        cats: [d.cat, d.second],
        pic: category(d).pic,
        areas: [d.city, d.other].filter(Boolean),
        available: true,
        verified: false,
        gallery: d.portfolio ? [d.portfolio] : [],
      });
      db.role = "provider";
      go(panel("", "provider"), "Profil oluşturuldu");
    },
    "Hizmet Veren Ol",
  );
};
