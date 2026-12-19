
import { fetchTracks } from "./liked.js";
import { fetchJPop } from "./j-pop.js";
import { fetchClassical } from "./classical.js";
import { fetchPodcastLibrary } from "./podcast-library.js";
import { fetchLikedLibrary } from "./liked-songs-library.js";
import { fetchJpopLibrary } from "./jpop-library.js";
import { fetchClassicalLibrary } from "./classical-library.js";
import { searchResults } from "./search.js";

// ---create a new playlist ---

const playlistModal = document.querySelector(".new-playlist-modal");
const playlistBtn = document.querySelector("#create-library-btn");
const overlay = document.querySelector(".overlay");
const closePlaylistBtn = playlistModal.querySelector(".close-btn");
const newlistInput = playlistModal.querySelector("input");
const errorMsg = playlistModal.querySelector("small");
const libraryContainer = document.querySelector(".library__card-container");
const toast = document.querySelector(".toast");
const logo = document.querySelector(".top-logo");

function hide(item) {
  item.classList.add("hide");
}

function show(item) {
  item.classList.remove("hide");
}

function openModal() {
  show(playlistModal);
  playlistModal.classList.add("flex");
  show(overlay);
  newlistInput.value = "";
}

function closeModal() {
  hide(playlistModal);
  playlistModal.classList.remove("flex");
  hide(overlay);
  hide(errorMsg);
}

// --- toggle success toast ---

function showToast() {
  toast.classList.add("flex");
  show(toast);
}

function hideToast() {
  toast.classList.remove("flex");
  hide(toast);
}

playlistBtn.addEventListener("click", () => {
  openModal();
});
closePlaylistBtn.addEventListener("click", closeModal);

// --- append to list ---

function renderPlaylists() {
  const newPlaylistCard = document.createElement("div");
  items.forEach((title) => {
    newPlaylistCard.innerHTML = `
                 <div class="library__card-wrapper" >
                     <div class="library__card-img library__card-img-new"></div>
                     <div class="library__title-details">
                       <p class="library__card-title">${title}</p>
                       <p class="library__card-details">0 track(s)</p>
                     </div>
                   </div>
                 `;
    libraryContainer.append(newPlaylistCard);

    const tagWrapper = document.querySelector(".tag-wrapper");
    const newTag = document.createElement("div");
    newTag.innerHTML = `
    <div class="category-tag">${title}</div>
    `;
    tagWrapper.append(newTag);

    newPlaylistCard.addEventListener("click", () => {
      openSearchModal();
    });
  });
}

let items = JSON.parse(localStorage.getItem("listTitle")) || [];
// renderPlaylists();

playlistModal.addEventListener("submit", (e) => {
  e.preventDefault();
  const newValue = newlistInput.value.trim();
  if (newValue === "") {
    show(errorMsg);
    return;
  }

  const savedData = JSON.parse(localStorage.getItem("listTitle")) || [];
  savedData.push(newValue);
  items = savedData;
  localStorage.setItem("listTitle", JSON.stringify(items));
  renderPlaylists();

  // --- modal display control ---
  closeModal();
  showToast();
  setTimeout(() => {
    hideToast();
  }, 3500);
});

// --- 📌load ---
document.addEventListener("DOMContentLoaded", renderPlaylists);

// --- switch track panels ---

const libraryCards = document.querySelectorAll(".library__card-wrapper");
const panelContainer = document.querySelector(".list__title-panel");
const trackContainer = document.querySelector(".list__item-container");

function loadLibraryContent(card) {
  libraryCards.forEach((card) =>
    card.classList.remove("library__card-wrapper-selected")
  );
  card.classList.add("library__card-wrapper-selected");
  panelContainer.innerHTML = "";
  trackContainer.innerHTML = "";
}

// --- show modal for empty playlist ---

const searchModal = document.querySelector(".search-track-modal");
const modalSearchBox = document.querySelector("#track-search-box");
const searchClose = searchModal.querySelector(".close-btn");

function openSearchModal() {
  show(searchModal);
  searchModal.classList.add("flex");
  show(overlay);
  modalSearchBox.value = "";
}

function closeSearchModal() {
  hide(searchModal);
  searchModal.classList.remove("flex");
  hide(overlay);
}

searchClose.addEventListener("click", closeSearchModal);

function libraryCardClick() {
  libraryCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      loadLibraryContent(card);
      if (index === 0) {
        fetchTracks();
      } else if (index === 1) {
        fetchPodcastLibrary();
      } else if (index === 2) {
        fetchJPop();
      } else if (index === 3) {
        fetchClassical();
      }
    });
  });
}

libraryCardClick();

document.addEventListener("DOMContentLoaded", fetchTracks);

// --- left side tag click control ---

const categoryTags = document.querySelectorAll(".category-tag");
const refreshBtn = document.querySelector(".refresh-btn");

categoryTags.forEach((tag, index) => {
  tag.addEventListener("click", () => {
    if (index === 0) {
      fetchLikedLibrary();
    } else if (index === 1) {
      fetchPodcastLibrary();
    } else if (index === 2) {
      fetchJpopLibrary();
    } else if (index === 3) {
      fetchClassicalLibrary();
    }
  });
});

// --- refresh screen ---

refreshBtn.addEventListener("click", () => {
  location.reload();  
});

logo.addEventListener('click', () => {
  location.reload();
})


searchResults();


// --- add track to playlist :  📌 does not work, need to fix!!---


const addBtn = document.querySelector("#fav-btn");
const addTrackModal = document.querySelector(".add-track-modal");
const closeBtn = addTrackModal.querySelector(".close-btn");


  addBtn.addEventListener("click", () => {
    show(addTrackModal);
    addTrackModal.classList.add("flex");
  });

addTrackModal.addEventListener('submit', (e) => {
  e.defaultPrevented();
  console.log('submit');
  if (e.target === closeBtn) {
    console.log('close');
    hide(addTrackModal);
    addTrackModal.classList.remove("flex");
  }
  })



// closeBtn.addEventListener('click', () => {
//   hide(addTrackModal);
//   addTrackModal.classList.remove('flex');
//   })
 