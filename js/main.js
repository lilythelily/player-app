
import { fetchJson } from "./podcast.js";
import { fetchTracks } from "./liked.js";
import { fetchJPop } from "./j-pop.js";
import { fetchClassical } from "./classical.js";
import { emptyContainer } from "./empty.js";
import { fetchPodcastLibrary } from "./podcast-library.js";
import { fetchLikedLibrary } from "./liked-songs-library.js";
import { fetchJpopLibrary } from "./jpop-library.js";
import { fetchClassicalLibrary } from "./classical-library.js";

// ---create a new playlist ---

const playlistModal = document.querySelector(".new-playlist-modal");
const playlistBtn = document.querySelector("#create-library-btn");
const overlay = document.querySelector(".overlay");
const closePlaylistBtn = playlistModal.querySelector(".close-btn");
const newlistInput = playlistModal.querySelector("input");
const errorMsg = playlistModal.querySelector("small");
const libraryContainer = document.querySelector(".library__card-container");
const toast = document.querySelector(".toast");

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

playlistBtn.addEventListener("click", openModal);
closePlaylistBtn.addEventListener("click", closeModal);

// --- append to list ---

function renderPlaylists() {
  items.forEach((title) => {
    const newPlaylistCard = document.createElement("div");
    newPlaylistCard.innerHTML = `
                 <div class="library__card-wrapper">
                     <div class="library__card-img library__card-img-new"></div>
                     <div class="library__title-details">
                       <p class="library__card-title">${title}</p>
                       <p class="library__card-details">0 song(s)</p>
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
  });
}

let items = JSON.parse(localStorage.getItem("listTitle")) || [];
renderPlaylists();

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
const searchClose = searchModal.querySelector('.close-btn');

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

searchClose.addEventListener('click', closeSearchModal);

libraryCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    loadLibraryContent(card);
    if (index === 0) {
      fetchTracks();
    } else if (index === 1) {
      fetchJson();
    } else if (index === 2) {
      fetchJPop();
    } else if (index === 3) {
      fetchClassical();
    } else {
      emptyContainer();
      openSearchModal();
    }
  });
});

document.addEventListener('DOMContentLoaded', fetchTracks);


// --- left side tag click control ---

const categoryTags = document.querySelectorAll('.category-tag');
const refreshBtn = document.querySelector(".refresh-btn");

categoryTags.forEach((tag, index) => {
  tag.addEventListener('click', () => {
    if (index === 0) {
      fetchLikedLibrary();
    }
    else if (index === 1) {
      fetchPodcastLibrary();
    } else if (index === 2) {
      fetchJpopLibrary();
    } else if (index === 3) {
      fetchClassicalLibrary();
    }
  })
})

function refreshLibrary() {
  libraryContainer.innerHTML = `
           <!-- --- card01 --- -->
          <div class="library__card-wrapper">
            <div class="library__card-img"></div>
            <div class="library__title-details">
              <p class="library__card-title">Liked Songs</p>
              <p class="library__card-details" id="total01">14 tracks</p>
            </div>
          </div>

          <!-- --- card02 --- -->
          <div class="library__card-wrapper">
            <div class="library__card-img library__card-img-podcast"></div>
            <div class="library__title-details">
              <p class="library__card-title">Podcast</p>
              <p class="library__card-details" id="total02">8 episodes</p>
            </div>
          </div>

                    <!-- --- card03 --- -->
          <div class="library__card-wrapper">
            <div class="library__card-img library__card-img-artists"></div>
            <div class="library__title-details">
              <p class="library__card-title">J-Pop</p>
              <p class="library__card-details" id="total03">12 tracks</p>
            </div>
          </div>

                            <!-- --- card04 --- -->
          <div class="library__card-wrapper">
            <div class="library__card-img library__card-img-classical"></div>
            <div class="library__title-details">
              <p class="library__card-title">Classical</p>
              <p class="library__card-details" id="total04">36 pieces</p>
            </div>
          </div>
  `;
}

refreshBtn.addEventListener('click', refreshLibrary);

      // --- audio playback ---

// const audio1 = document.querySelector('#audio1');
//       const playAllBtns = document.querySelectorAll(".play-all-btn");
//       const playTrackBtn = document.querySelector(".play-btn-small");
//       const playbackBtn = document.querySelector(".playback__play-btn");


// playbackBtn.addEventListener('click', () => {
//   audio1.play();
// })

  
