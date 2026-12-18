const key = "ada.v1",
  uid = () => crypto.randomUUID?.() || Date.now() + "-" + Math.random();
async function loadData() {
  let cached = localStorage.getItem(key);
  if (cached) db = JSON.parse(cached);
  else {
    db = {
      plans,
      users: [
        { id: "c", name: "Ada Deniz", city: cities[0] },
        { id: "a", name: "Admin" },
      ],
      reports: [],
      favorites: [],
      notifications: [],
      bookings: [],
      audit: [],
      lang: "tr",
    };
    await Promise.all(
      "categories providers services requests offers reviews messages"
        .split(" ")
        .map(
          async (name) =>
            (db[name] = await (await fetch("data/" + name + ".json")).json()),
        ),
    );
    for (const table of Object.values(db).filter(Array.isArray)) {
      for (const entry of table) {
        entry.createdAt ??= "2026-11-01T10:00:00Z";
        entry.updatedAt ??= entry.createdAt;
        entry.status ??= "active";
      }
    }
    db.users.push(
      ...db.providers.map(({ id, name, city }) => ({ id, name, city })),
      ...db.requests
        .slice(3)
        .map((j, i) => ({ id: j.owner, name: "Müşteri " + (i + 4) })),
    );
    save();
  }
  user = get("users", db.session);
  role = db.role;
  if (user?.blocked) actions.logout();
}
function save(event) {
  if (event)
    db.audit.unshift({
      id: uid(),
      actor: db.session,
      event,
      date: new Date().toLocaleString(),
    });
  try {
    localStorage.setItem(key, JSON.stringify(db));
  } catch (e) {
    alert("Depolama dolu. Daha küçük görsel deneyin.");
    location.reload();
    throw e;
  }
}
const get = (table, key) => db[table].find((x) => x.id === key);
function put(table, values) {
  let old = get(table, values.id),
    now = new Date().toISOString();
  if (!old) {
    old = { id: uid(), createdAt: now, status: "active" };
    db[table].unshift(old);
  }
  return Object.assign(old, values, { updatedAt: now });
}
function notify(owner, body, url) {
  put("notifications", { owner, body, url });
}
function go(url, event) {
  save(event);
  location.href = url;
}
function refresh(event) {
  save(event);
  location.reload();
}
window.addEventListener("storage", (e) => {
  if (e.key === key) location.reload();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
