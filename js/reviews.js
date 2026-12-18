const reviews = (k) => db.reviews.filter((r) => r.provider === k && !r.hidden);
const mean = (a) => a.reduce((s, n) => s + Number(n), 0) / (a.length || 1);
const average = (k) => mean(reviews(k).map((r) => mean(r.score))).toFixed(1);
const dimensions = [
  "Hizmet kalitesi",
  "İletişim",
  "Zamanında teslim",
  "Fiyat performansı",
];
const breakdown = (k) =>
  dimensions
    .map((x, i) => {
      let n = mean(reviews(k).map((r) => r.score[i]));
      return `<p>${x} <meter max="5" value="${n}"></meter> ${n.toFixed(1)}</p>`;
    })
    .join("");
const completed = (k) =>
  [...db.requests, ...db.bookings].filter(
    (j) => j.provider === k && j.status === "Tamamlandı",
  );
function reviewCard(r) {
  return box(
    `<b>★ ${mean(r.score).toFixed(1)} · ${h(r.item)}</b><p>${h(r.date)} · ${h(person(r.owner))}</p><p>${h(r.body)}</p>${r.reply ? "<b>" + h(person(r.provider)) + "</b><p>" + h(r.reply) + "</p>" : ""}${row((r.provider === user?.id ? btn("reply", "Yanıtla", r.id, "soft") : "") + btn("report", "Yorumu Bildir", r.id, "plain", "flag"))}`,
  );
}
actions.reply = (k) =>
  modal("Yanıtla", area("reply", "Yanıt"), (d) => {
    let r = get("reviews", k);
    if (r.provider === user.id) {
      r.reply = d.reply;
      refresh("Yanıt");
    }
  });
actions.report = (k) =>
  modal("Bildir", area("body", "Açıklama"), (d) => {
    put("reports", { ...d, target: k, owner: user?.id });
    save("Bildirim");
    dialog.close();
    toast("Kaydedildi");
  });
actions.review = (k) => {
  let j = job(k);
  if (
    j.status !== "Tamamlandı" ||
    j.owner !== user.id ||
    db.reviews.some((r) => r.job === k)
  )
    return;
  modal(
    "Değerlendir",
    dimensions
      .map((x, i) =>
        select(
          "s" + i,
          x,
          [5, 4, 3, 2, 1].map((n) => [n, "★".repeat(n)]),
        ),
      )
      .join("") + area("body", "Yorum"),
    (d) => {
      put("reviews", {
        job: k,
        owner: user.id,
        provider: j.provider,
        body: d.body,
        item: j.item,
        score: dimensions.map((x, i) => +d["s" + i]),
        date: today(),
      });
      notify(j.provider, "Yeni yorum", profile(j.provider));
      refresh("Değerlendirme");
    },
    "Yorumu Gönder",
  );
};
