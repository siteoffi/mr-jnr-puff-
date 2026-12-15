const brands = [
  "REDBULL",
  "JNR",
  "AL FAKHER",
  "RAZZBAR",
  "ADALYA",
  "LOST MARY",
  "ELFBAR",
  "GEEK BAR",
  "RANDM",
  "FUMOT"
];

const brandsGrid = document.getElementById("brandsGrid");
const selectionList = document.getElementById("selectionList");
const count = document.getElementById("count");

let selection = [];

function displayBrands() {
  brandsGrid.innerHTML = "";

  brands.forEach((brand, index) => {
    const card = document.createElement("div");
    card.className = "brand-card";

    card.innerHTML = `
      <h3>${brand}</h3>
      <p>Présentation de la marque</p>
      <button type="button" class="details-btn">Découvrir</button>
      <div class="brand-details">
        <p>Vous consultez la présentation informative de ${brand}.</p>
        <button type="button" class="select-btn">Ajouter à ma sélection</button>
      </div>
    `;

    const details = card.querySelector(".brand-details");

    card.querySelector(".details-btn").addEventListener("click", () => {
      details.classList.toggle("show");
    });

    card.querySelector(".select-btn").addEventListener("click", () => {
      if (!selection.includes(brand)) {
        selection.push(brand);
        displaySelection();
      }
    });

    brandsGrid.appendChild(card);
  });
}

function displaySelection() {
  count.textContent = selection.length;

  if (selection.length === 0) {
    selectionList.innerHTML =
      '<p class="empty">Aucune marque sélectionnée.</p>';
    return;
  }

  selectionList.innerHTML = "";

  selection.forEach((brand, index) => {
    const item = document.createElement("div");
    item.className = "selection-item";

    const name = document.createElement("strong");
    name.textContent = brand;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Retirer";

    removeButton.addEventListener("click", () => {
      selection.splice(index, 1);
      displaySelection();
    });

    item.appendChild(name);
    item.appendChild(removeButton);
    selectionList.appendChild(item);
  });
}

document.getElementById("clearSelection").addEventListener("click", () => {
  selection = [];
  displaySelection();
});

displayBrands();
displaySelection();
