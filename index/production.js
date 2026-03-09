const searchInput = document.getElementById("prod-search");
const sortSelect = document.getElementById("sort-shows");
const tabs = document.querySelectorAll(".tab-btn");
const list = document.querySelector(".production-list");
const items = document.querySelectorAll(".production-item");

let currentTab = "upcoming";

/* AUTO MOVE UPCOMING → OLD */

function updateShowStatus() {
  const now = new Date();

  items.forEach((item) => {
    const date = item.dataset.date;
    const time = item.dataset.time;

    if (!date || !time) return;

    const showDate = new Date(`${date}T${time}`);

    if (now > showDate) {
      item.dataset.type = "old";
    }
  });
}

/* ADD DATE BADGE */

function addShowBadge() {
  items.forEach((item) => {
    const date = item.dataset.date;
    const time = item.dataset.time;

    if (!date || !time) return;

    const badge = document.createElement("span");
    badge.classList.add("show-date-badge");

    const d = new Date(`${date}T${time}`);

    badge.innerText =
      d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }) +
      " • " +
      d.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

    item.querySelector(".prod-info").appendChild(badge);
  });
}

/* SORT */

function sortShows() {
  const shows = Array.from(document.querySelectorAll(".production-item"));

  shows.sort((a, b) => {
    const dateA = new Date(a.dataset.date || "2000-01-01");
    const dateB = new Date(b.dataset.date || "2000-01-01");

    if (sortSelect.value === "latest") {
      return dateB - dateA;
    } else {
      return dateA - dateB;
    }
  });

  shows.forEach((show) => list.appendChild(show));
}

/* SEARCH + FILTER */

function filterShows() {
  const term = searchInput.value.toLowerCase();

  items.forEach((item) => {
    const name = item.querySelector("h3").innerText.toLowerCase();
    const type = item.dataset.type;

    let matchTab;

    if (currentTab === "upcoming") {
      matchTab = type === "upcoming";
    } else {
      matchTab = true;
    }

    const matchSearch = name.includes(term);

    if (matchTab && matchSearch) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    currentTab = tab.dataset.filter;

    searchInput.value = "";

    filterShows();
  });
});

searchInput.addEventListener("input", filterShows);
sortSelect.addEventListener("change", sortShows);

updateShowStatus();
addShowBadge();
sortShows();
filterShows();

/* ========================= */
/* SHOW DETAILS MODAL */
/* ========================= */

const modal = document.getElementById("showModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");

const closeBtn = document.querySelector(".close-btn");

items.forEach((item) => {

item.addEventListener("click", () => {

const title = item.querySelector("h3").innerText;
const date = item.dataset.date;
const time = item.dataset.time;
const price = item.dataset.price;
const poster = item.dataset.poster;
const description = item.dataset.description;

modalPoster.src = poster;
modalTitle.innerText = title;

modalDate.innerText = "Show Date: " + date + " " + time;
modalPrice.innerText = "Ticket Price: " + price;
modalDescription.innerText = description;

modal.style.display = "flex";

});

});

closeBtn.onclick = () => {
modal.style.display = "none";
};

window.onclick = (e) => {
if (e.target === modal) {
modal.style.display = "none";
}
};