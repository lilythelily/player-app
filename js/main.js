import { fetchTracks } from "./liked.js";
import { fetchJPop } from "./j-pop.js";
import { fetchClassical } from "./classical.js";
import { fetchPodcastLibrary } from "./podcast-library.js";
import { fetchLikedLibrary } from "./liked-songs-library.js";
import { fetchJpopLibrary } from "./jpop-library.js";
import { fetchClassicalLibrary } from "./classical-library.js";
import { searchResults } from "./search.js";
import { emptyList } from "./empty.js";
import {
  getPlaylistTracksMap,
  updateAsideTrackCounts,
} from "./playlistStore.js";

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
const dataContainer = document.querySelector(".data-container");
const resultContainer = document.querySelector(".result-container");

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

// --- update dropdown menus ---

const playlistOptions = ["Liked Songs", "Podcast", "J-Pop", "Classical"];

function updateDropdownOptions() {
  const dropdown = document.querySelector("select");

  const allOptions = [...new Set([...playlistOptions, ...items])];
  dropdown.innerHTML = "";

  allOptions.forEach((option) => {
    const newOption = document.createElement("option");
    newOption.value = option;
    newOption.textContent = option;
    dropdown.append(newOption);
  });
}

// --- append to list ---

function renderPlaylists() {
  libraryContainer
    .querySelectorAll(".custom-playlist-card")
    .forEach((el) => el.remove());

  items.forEach((title) => {
    const newPlaylistCard = document.createElement("div");
    newPlaylistCard.classList.add("custom-playlist-card");
    newPlaylistCard.innerHTML = `
                 <div class="library__card-wrapper new-card-wrapper" >
                     <div class="library__card-img library__card-img-new"></div>
                     <div class="library__title-details">
                       <p class="library__card-title">${title}</p>
                       <p class="library__card-details">0 track(s)</p>
                     </div>
                   </div>
                 `;

    const newCard = newPlaylistCard.querySelector(".new-card-wrapper");
    newCard.addEventListener("click", () => {
      // emptyList();

      renderCustomPlaylistTracks(title);

      const tagWrapper = document.querySelector(".tag-wrapper");
      const newTag = document.createElement("div");
      newTag.innerHTML = `
    <div class="category-tag">${title}</div>
    `;
      tagWrapper.append(newTag);
    });
    libraryContainer.append(newPlaylistCard);
  });
  updateDropdownOptions();
  updateAsideTrackCounts();
}

// --- render tracks from newly created playlist ---

function renderCustomPlaylistTracks(playlistTitle) {
  const tracksMap = getPlaylistTracksMap();
  const tracks = tracksMap[playlistTitle] || [];

  if (dataContainer) show(dataContainer);
  if (resultContainer) hide(resultContainer);

  if (panelContainer) {
    panelContainer.innerHTML = `
      <div class="list__title-wrapper">
        <div class="list__title-img-text">
          <div class="list__title-img-new"></div>
          <div class="list__title-text">
            <p class="list__category">Playlist</p>
            <h1 class="list__title">${playlistTitle}</h1>
            <p class="list__author">${tracks.length} track(s)</p>
          </div>
        </div>
      </div>
    `;
  }

  if (!trackContainer) return;
  trackContainer.innerHTML = "";

  if (tracks.length === 0) {
    emptyList();
    return;
  }

  const playbackContainer = document.querySelector(".playback__info");
  const audio = document.querySelector("audio");
  let activePlayBtn = null;

  audio.addEventListener("ended", () => {
    if (activePlayBtn) {
      activePlayBtn.classLIst.remove("play-btn-small-pause");
      activePlayBtn = null;
    }
  });

  tracks.forEach((track) => {
    const artistLabel = track.artist || track.subtitle || "";
    const composerLabel = track.composer ? `- ${track.composer}` : "";

    const item = document.createElement("div");

    item.innerHTML = `
     <div class="list__item">
              <div class="list__item-img-title">
                <div class="search__cover-img"></div>
                <div class="list__item-title-artist">
                <p class="list__item-title">${track.title}</p>
                <div class="list__item-artist" id="new-artist-composer">${artistLabel}${composerLabel}</div></div>
            </div>
            <div class="list__item-btns">
            <button type="button" class="play-btn-small" aria-label="Play"></button>
            <button type="button" class="remove delete" aria-label="Remove from list"></button></div>
          </div>
    `;

    let isPlaying = false;
    trackContainer.addEventListener("click", (e) => {
      const target = e.target.closest(".play-btn-small");
      if (!target) return;
      if (isPlaying === false) {
        audio.src = "../assets/clip/instrumental.mp3";
        target.classList.add("play-btn-small-pause");
        audio.play();
        isPlaying = true;
      } else {
        audio.pause();
        target.classList.remove("play-btn-small-pause");
        isPlaying = false;
      }
    });


    item.addEventListener("click", () => {
      if (playbackContainer) {
        playbackContainer.innerHTML = `
          <div class="search__cover-img"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">${track.title}</p>
            <p class="playback__title">${artistLabel || playlistTitle}</p>
          </div>
          <button
            type="button"
            class="add-to-fav"
            aria-label="Add to favorite"
          ></button>
        `;
      }
    });

    trackContainer.append(item);
  });
}

// --- playlist modal control ---

let items = JSON.parse(localStorage.getItem("listTitle")) || [];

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
document.addEventListener("DOMContentLoaded", () => {
  renderPlaylists();
  updateAsideTrackCounts();
  show(main);
  hide(settingsSection);
});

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
  show(dataContainer);
  hide(resultContainer);
}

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

logo.addEventListener("click", () => {
  location.reload();
  hide(settingsSection);
  show(main);
});

searchResults();


// --- settings screen control ---

const profileIcon = document.querySelector(".profile-icon");
const settingsSection = document.querySelector('.settings-section');
const main = document.querySelector('main');
const activeToggles = document.querySelectorAll(".settings__toggleBtn-active");

profileIcon.addEventListener('click', () => {
  hide(main);
  show(settingsSection);
})

activeToggles.forEach(btn => {
  btn.addEventListener('click', () => {
    const circle = btn.firstElementChild;
    btn.classList.toggle("settings__toggleBtn-inactive");
    circle.classList.toggle('toggle-circle-inactive');
  })
})

