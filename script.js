
const brands = [
  {
    name: "REDBULL",
    symbol: "RB",
    description: "Fiche informative de la marque REDBULL."
  },
  {
    name: "JNR",
    symbol: "JNR",
    description: "Fiche informative de la marque JNR."
  },
  {
    name: "AL FAKHER",
    symbol: "AF",
    description: "Fiche informative de la marque AL FAKHER."
  },
  {
    name: "RAZZBAR",
    symbol: "RZ",
    description: "Fiche informative de la marque RAZZBAR."
  },
  {
    name: "ADALYA",
    symbol: "AD",
    description: "Fiche informative de la marque ADALYA."
  },
  {
    name: "LOST MARY",
    symbol: "LM",
    description: "Fiche informative de la marque LOST MARY."
  },
  {
    name: "ELFBAR",
    symbol: "ELF",
    description: "Fiche informative de la marque ELFBAR."
  },
  {
    name: "GEEK BAR",
    symbol: "GB",
    description: "Fiche informative de la marque GEEK BAR."
  },
  {
    name: "RANDM",
    symbol: "R",
    description: "Fiche informative de la marque RANDM."
  },
  {
    name: "FUMOT",
    symbol: "FM",
    description: "Fiche informative de la marque FUMOT."
  }
];

const grid = document.getElementById("brandGrid");
const details = document.getElementById("brandDetails");

brands.forEach(brand => {
  const card = document.createElement("button");

  card.className = "brand-card";
  card.type = "button";

  const symbol = document.createElement("span");
  symbol.className = "brand-symbol";
  symbol.textContent = brand.symbol;

  const name = document.createElement("span");
  name.className = "brand-name";
  name.textContent = brand.name;

  const hint = document.createElement("span");
  hint.className = "brand-hint";
  hint.textContent = "Consulter la fiche →";

  card.append(symbol, name, hint);

  card.addEventListener("click", () => {
    document.querySelectorAll(".brand-card").forEach(item => {
      item.classList.remove("active");
    });

    card.classList.add("active");

    document.getElementById("detailTitle").textContent = brand.name;
    document.getElementById("detailDescription").textContent =
      brand.description;

    details.hidden = false;
    details.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });

  grid.appendChild(card);
});

document.getElementById("closeDetail").addEventListener("click", () => {
  details.hidden = true;

  document.querySelectorAll(".brand-card").forEach(item => {
    item.classList.remove("active");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});
