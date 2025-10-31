window.addEventListener("DOMContentLoaded", () => {
  // Load saved state or initialize
  let savedData = JSON.parse(localStorage.getItem("cookieData")) || {};
  let count = savedData.count || 0;
  const baseClick = 1;

  const shopItems = [
    {
      id: "cursor",
      name: "Cursor",
      baseCost: 15,
      cps: 1,
      owned: savedData.cursor || 0,
    },
    {
      id: "grandma",
      name: "Grandma",
      baseCost: 100,
      cps: 8,
      owned: savedData.grandma || 0,
    },
    {
      id: "factory",
      name: "Factory",
      baseCost: 500,
      cps: 50,
      owned: savedData.factory || 0,
    },
  ];

  const counterEl = document.getElementById("cookie-count");
  const cookieEl = document.getElementById("cookie");
  const shopListEl = document.getElementById("shop-list");

  function costFor(item) {
    return Math.floor(item.baseCost * Math.pow(1.15, item.owned));
  }

  function totalCps() {
    return shopItems.reduce((sum, it) => sum + it.cps * it.owned, 0);
  }

  function renderShop() {
    shopListEl.innerHTML = "";
    shopItems.forEach((item) => {
      const cost = costFor(item);
      const disabled = count < cost ? "disabled" : "";
      const div = document.createElement("div");
      div.className = "shop-item";
      div.innerHTML = `
        <span>${item.name} (Owned: ${item.owned}) - Cost: ${cost}</span>
        <button ${disabled} data-id="${item.id}">Buy</button>
      `;
      shopListEl.appendChild(div);
    });
  }

  function saveGame() {
    const saveData = {
      count: count,
      cursor: shopItems.find((i) => i.id === "cursor").owned,
      grandma: shopItems.find((i) => i.id === "grandma").owned,
      factory: shopItems.find((i) => i.id === "factory").owned,
    };
    localStorage.setItem("cookieData", JSON.stringify(saveData));
  }

  function render() {
    counterEl.innerText = `Cookies: ${Math.floor(count)}`;
    renderShop();
    saveGame(); // save every render
  }

  // Click cookie
  cookieEl.addEventListener("click", () => {
    count += baseClick;
    render();
  });

  // Buy items
  shopListEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;

    const id = btn.getAttribute("data-id");
    const item = shopItems.find((i) => i.id === id);
    const cost = costFor(item);

    if (count >= cost) {
      count -= cost;
      item.owned += 1;
      render();
    }
  });

  // Add cookies per second
  setInterval(() => {
    count += totalCps();
    render();
  }, 1000);

  render(); // initial render
});
