let cookie = 0;

let cursor = 0;
let factories = 0;

let cursorCost = 25;
let factoryCost = 100;

const cookiesEl = document.getElementById("cookies");

const cursorCostEl = document.getElementById("cursorCost");
const factoryCostEl = document.getElementById("factoryCost");

const cursorCountEl = document.getElementById("cursorCount");
const cursorCountEl = document.getElementById("factoryCount");


function updateUI() {
    cookiesEl.textContent = Math.floor(cookies);

    cursorCountEl.textContent = cursorCost;
    factoryCountEl.textContent = factoryCost;

    cursorCountEl.textContent = cursor;
    factoryCountEl.textContant = factories;
}

//Cookie click
document.getElementById("cookie").addEventListener("click", () => {
    cookies++ +;
    updateUI();
});

//buy