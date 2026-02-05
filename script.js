const API_KEY = "8A3cn9p7KoOawtNnecsteonX30Knxty6USlGvLHV";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

const imageContainer = document.getElementById("current-image-container");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchHistory = document.getElementById("search-history");

/* -----------------------------
   Fetch Current Image of the Day
--------------------------------*/
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];

  try {
    const res = await fetch(
      `${BASE_URL}?date=${currentDate}&api_key=${API_KEY}`,
    );
    const data = await res.json();
    renderImage(data);
  } catch (error) {
    imageContainer.innerHTML = "<p>Failed to load image.</p>";
  }
}

/* -----------------------------
   Fetch Image for Selected Date
--------------------------------*/
async function getImageOfTheDay(date) {
  try {
    const res = await fetch(`${BASE_URL}?date=${date}&api_key=${API_KEY}`);
    const data = await res.json();
    renderImage(data);
    saveSearch(date);
    addSearchToHistory();
  } catch (error) {
    imageContainer.innerHTML = "<p>Failed to load image.</p>";
  }
}

/* -----------------------------
   Render Image Data
--------------------------------*/
function renderImage(data) {
  let media = "";

  if (data.media_type === "image") {
    media = `<img src="${data.url}" alt="${data.title}" />`;
  } else {
    media = `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`;
  }

  imageContainer.innerHTML = `
    <h2>${data.title}</h2>
    <p>${data.date}</p>
    ${media}
    <p>${data.explanation}</p>
  `;
}

/* -----------------------------
   Save Search to Local Storage
--------------------------------*/
function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

/* -----------------------------
   Display Search History
--------------------------------*/
function addSearchToHistory() {
  const searches = JSON.parse(localStorage.getItem("searches")) || [];
  searchHistory.innerHTML = "";

  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", () => getImageOfTheDay(date));
    searchHistory.appendChild(li);
  });
}

/* -----------------------------
   Event Listeners
--------------------------------*/
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = searchInput.value;
  if (date) {
    getImageOfTheDay(date);
  }
});

/* -----------------------------
   Initial Load
--------------------------------*/
getCurrentImageOfTheDay();
addSearchToHistory();
