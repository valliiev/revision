import products from "./data.js";

const CountriesWrap = document.querySelector(".phone-list");
const searchInput = document.querySelector("#search-input");
const filterBtns = document.querySelectorAll(".filter-btn");

let cartCount = 0;

// >============================================================

function createStars(phone) {
  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    starsHTML += `
      <span class="star">
        <span class="star-half left" data-value="${i - 0.5}">&#9733;</span>
        <span class="star-half right" data-value="${i}">&#9733;</span>
      </span>
    `;
  }
  return `
    <div class="card-rating" data-id="${phone.id}" data-current="${phone.rating}">
      ${starsHTML}
      <span class="rating-value">${phone.rating}</span>
    </div>
  `;
}

function updateStars(card, value) {
  card.querySelectorAll(".star").forEach((s) => {
    const val = +s.querySelector(".right").dataset.value;
    if (value >= val) {
      s.classList.add("full");
      s.classList.remove("half", "empty");
    } else if (value >= val - 0.5) {
      s.classList.add("half");
      s.classList.remove("full", "empty");
    } else {
      s.classList.add("empty");
      s.classList.remove("full", "half");
    }
  });
}

// >============================================================

function updateUI(countryArr) {
  CountriesWrap.innerHTML = "";

  countryArr.forEach((phone) => {
    const card = document.createElement("div");
    card.classList.add("cardphone");

    card.innerHTML = `
      <div class="card-img">
        <img src="${phone.image}" alt="${phone.name}" />
      </div>
      <div class="card-details">
        <h3 class="phone-name">${phone.name}</h3>
        
        <p><strong>Price:</strong> ${phone.price} $</p>
        <p><strong>Stock:</strong> ${phone.stock}</p>
        ${createStars(phone)}
        <button class="add-btn js-add-to-cart">Add to Cart</button>
      </div>
    `;

    updateStars(card, phone.rating);

    // Yulduzcha hodisalari
    card.querySelectorAll(".star-half").forEach((half) => {
      half.addEventListener("mouseenter", () => {
        updateStars(card, +half.dataset.value);
      });

      half.addEventListener("click", () => {
        const val = +half.dataset.value;
        card.querySelector(".card-rating").dataset.current = val;
        card.querySelector(".rating-value").textContent =
          val % 1 === 0 ? val + ".0" : val;
        updateStars(card, val);
      });
    });

    card.querySelector(".card-rating").addEventListener("mouseleave", () => {
      const current = +card.querySelector(".card-rating").dataset.current;
      updateStars(card, current);
    });

    // >==============================================================================================

    let phoneCount = 0;
    const btn = card.querySelector(".js-add-to-cart");
    btn.addEventListener("click", () => {
      if (phoneCount >= phone.stock) {
        alert(`Maksimal ${phone.stock} ta qo'shish mumkin!`);
        return;
      }
      phoneCount++;
      cartCount++;
      document.querySelector(".cart-count").textContent = cartCount;
    });

    CountriesWrap.appendChild(card);
  });
}

updateUI(products);

// >============================================================

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase().trim();

  if (searchValue === "") {
    updateUI(products);
    return;
  }

  const filtered = products.filter((phone) =>
    phone.name.toLowerCase().includes(searchValue),
  );

  if (filtered.length === 0) {
    CountriesWrap.innerHTML = `
      <div class="not-found">
        <h2>Bunday mahsulot yo'q...</h2>
        <p>"${searchInput.value}" nomli mahsulot topilmadi</p>
      </div>
    `;
  } else {
    updateUI(filtered);
  }
});

// >============================================================

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    const filtered =
      category === "All"
        ? products
        : products.filter((p) => p.category === category);

    updateUI(filtered);
  });
});
