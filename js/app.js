async function boot() {
  await loadData();
  shell();
  let render = routes[page] || routes["404"];
  if (page === "index")
    main.innerHTML =
      (db.notice ? '<div class="note">' + h(db.notice) + "</div>" : "") +
      render();
  else
    main.innerHTML = '<section class="wrap content">' + render() + "</section>";
  if (page === "index") {
    let input = $(".search input");
    const adapt = () => {
      input.placeholder =
        innerWidth < 1220
          ? t("Hangi hizmete ihtiyacın var?", "What service do you need?")
          : t(
              "Örneğin: Klima tamiri, ev temizliği, nakliye...",
              "Try AC repair, cleaning, moving...",
            );
    };
    adapt();
    window.addEventListener("resize", adapt);
  }
  paint();
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
routes["404"] = () =>
  "<h1>Sayfa bulunamadı</h1>" + link("index.html", "Ana Sayfa", "btn");
boot().catch((e) => {
  console.error(e);
  main.textContent = "AdaHizmet yüklenemedi. Live Server ile açın.";
});
