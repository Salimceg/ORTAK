routes.messages = () => {
  if (!user) return gate();
  let k = user.id,
    threads = new Map();
  for (let m of db.messages) {
    if (m.sender !== k && m.to !== k) continue;
    let other = m.sender === k ? m.to : m.sender;
    if (!threads.has(other)) threads.set(other, []);
    threads.get(other).push(m);
  }
  let to = get("users", id) && id !== k ? id : threads.keys().next().value;
  if (id === k)
    return narrow(
      "<h1>Mesajlar</h1><p>Kendine mesaj gönderemezsin.</p>" +
        link("providers.html", "Hizmet Verenler", "btn"),
    );
  if (to && !threads.has(to)) threads.set(to, []);
  let list = [...threads]
    .map(
      ([key, msgs]) =>
        `<a href="${h(path("messages", { id: key }))}" class="thread ${key === to ? "active" : ""}">${avatar(key)}<div><b>${h(person(key))}</b><small>${h(msgs[0]?.body || "—")}</small></div>${msgs.some((m) => m.to === k && !m.read) ? '<b class="green">●</b>' : ""}</a>`,
    )
    .join("");
  if (!to)
    return narrow(
      "<h1>Mesajlar</h1>" +
        empty() +
        link("providers.html", "Hizmet Verenler", "btn"),
    );
  let msgs = threads.get(to),
    ref = job(param("job") || msgs.find((m) => m.job)?.job);
  if (ref && ![k, to].includes(ref.owner)) ref = null;
  msgs.forEach((m) => {
    if (m.to === k) m.read = true;
  });
  save();
  bindForm((d) => {
    if (!d.body && !d.image) return toast("Mesaj yazın");
    if (get("users", to).blocked) return toast("Hesap askıda");
    put("messages", {
      ...d,
      sender: k,
      to,
      job: ref?.id,
      date: new Date().toLocaleString(),
    });
    notify(to, person(k) + " · Mesaj", path("messages", { id: k }));
    go(path("messages", { id: to }), "Mesaj gönderildi");
  });
  queueMicrotask(() => {
    let log = $(".log");
    log.scrollTop = log.scrollHeight;
    $("#threadSearch").oninput = (e) =>
      $$(".thread").forEach(
        (a) =>
          (a.style.display = norm(a.textContent).includes(norm(e.target.value))
            ? ""
            : "none"),
      );
  });
  return `<h1>Mesajlar</h1><p class="note">Yerel demo · Mesajlar bu tarayıcıda saklanır. Gerçek zamanlı sunucu bağlantısı yoktur.</p><div class="layout chat"><aside><input type="search" id="threadSearch" placeholder="Ara" aria-label="Ara">${list}</aside><article>${row(avatar(to) + "<b>" + h(person(to)) + "</b>")}${ref ? '<div class="note">' + icon("briefcase") + " " + h(ref.title) + " · " + h(ref.status) + "</div>" : ""}<div class="log">${msgs
    .slice()
    .reverse()
    .map(
      (m) =>
        `<div class="bubble ${m.sender === k ? "sent" : ""}">${m.image ? pic(m.image, "Ek") : ""}${h(m.body)}<small>${h(m.date)}</small></div>`,
    )
    .join(
      "",
    )}</div><form>${field("body", "Mesaj", "", "text", "optional")}${file("image", "Fotoğraf")}${submit("Gönder", "send")}</form></article></div>`;
};
