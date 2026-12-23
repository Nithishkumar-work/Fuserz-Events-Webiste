"use strict";
const menu = document.querySelector(".menu"),
  nav = document.getElementById("nav-links");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!nav.classList.contains("open")) return;
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "☰";
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) menu.click();
  });
}
const services = window.SERVICES || {},
  params = new URLSearchParams(location.search);
const categories = document.getElementById("categories"),
  catalog = document.getElementById("catalog"),
  search = document.getElementById("service-search"),
  count = document.getElementById("result-count");
if (categories && catalog && search && count) {
  const entries = Object.entries(services);
  let active = entries.some(([category]) => category === params.get("category"))
    ? params.get("category")
    : "All services";
  const filters = ["All services", ...entries.map(([category]) => category)];
  const buttons = filters.map((name) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "category-btn";
    b.textContent = name;
    b.addEventListener("click", () => {
      active = name;
      render();
    });
    categories.append(b);
    return b;
  });
  function render() {
    const q = search.value.trim().toLowerCase();
    let matches = 0;
    catalog.replaceChildren();
    buttons.forEach((b, i) => {
      const selected = filters[i] === active;
      b.classList.toggle("active", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    for (const [category, items] of entries) {
      if (active !== "All services" && active !== category) continue;
      const filtered = items.filter(
        (item) =>
          !q ||
          item.toLowerCase().includes(q) ||
          category.toLowerCase().includes(q),
      );
      if (!filtered.length) continue;
      matches += filtered.length;
      const group = document.createElement("section");
      group.className = "catalog-group";
      const h = document.createElement("h3");
      h.textContent = category;
      group.append(h);
      const grid = document.createElement("div");
      grid.className = "catalog-items";
      for (const item of filtered) {
        const tile = document.createElement("div");
        tile.className = "catalog-item";
        const name = document.createElement("span");
        name.textContent = item;
        const a = document.createElement("a");
        a.href = "contact.html?service=" + encodeURIComponent(item);
        a.textContent = "Enquire";
        a.setAttribute("aria-label", "Enquire about " + item);
        tile.append(name, a);
        grid.append(tile);
      }
      group.append(grid);
      catalog.append(group);
    }
    count.textContent =
      matches + " service" + (matches === 1 ? "" : "s") + " found";
    if (!matches) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent =
        "No matching services. Try a different search or choose All services.";
      catalog.append(empty);
    }
  }
  search.addEventListener("input", render);
  render();
}
const form = document.getElementById("enquiry"),
  select = document.getElementById("service");
if (form && select) {
  for (const [category, items] of Object.entries(services)) {
    const group = document.createElement("optgroup");
    group.label = category;
    for (const item of items) {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      group.append(option);
    }
    select.append(group);
  }
  const other = document.createElement("option");
  other.value = "Other / Custom Event";
  other.textContent = "Other / Custom Event";
  select.append(other);
  if (params.has("service")) {
    const requested = params.get("service");
    if (Array.from(select.options).some((o) => o.value === requested))
      select.value = requested;
  }
  function message() {
    const data = new FormData(form);
    const fields = [
      ["Name", "name"],
      ["Phone", "phone"],
      ["Event / service", "service"],
      ["Event date", "date"],
      ["Guests", "guests"],
      ["Venue / location", "location"],
      ["Requirements", "message"],
    ];
    return (
      "Hello Fuserz Events! I would like to enquire about an event.\n\n" +
      fields
        .map(
          ([label, key]) => label + ": " + (data.get(key) || "Not specified"),
        )
        .join("\n") +
      "\n\nPlease share the details and a personalised quote. Thank you!"
    );
  }
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (!form.reportValidity()) return;
    window.open(
      "https://wa.me/919710222121?text=" + encodeURIComponent(message()),
      "_blank",
      "noopener,noreferrer",
    );
  });
  document.getElementById("email-enquiry").addEventListener("click", () => {
    if (!form.reportValidity()) return;
    location.href =
      "mailto:fuserz2015@gmail.com?subject=" +
      encodeURIComponent("Fuserz Events enquiry – " + select.value) +
      "&body=" +
      encodeURIComponent(message());
  });
}
const box = document.getElementById("lightbox"),
  inner = document.getElementById("lightbox-content"),
  boxCaption = document.getElementById("lightbox-caption");
if (box && inner && boxCaption) {
  let opener;
  document.querySelectorAll("[data-gallery]").forEach((button) =>
    button.addEventListener("click", () => {
      opener = button;
      inner.replaceChildren();
      if (button.dataset.gallery === "full") {
        const img = new Image();
        img.src = button.dataset.src;
        img.alt = button.dataset.title;
        inner.append(img);
      } else {
        const crop = button.querySelector(".photo").cloneNode(true);
        crop.style.aspectRatio = "1.45";
        crop.style.width = "min(100%, 760px)";
        inner.append(crop);
      }
      boxCaption.textContent = button.dataset.title;
      box.showModal();
    }),
  );
  document
    .getElementById("close-lightbox")
    .addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener("close", () => {
    if (opener) opener.focus();
  });
}
