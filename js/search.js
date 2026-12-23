import {
  addTrackToPlaylist,
  refreshPlaylistSelect,
  updateAsideTrackCounts,
} from "./playlistStore.js";

export async function searchResults() {
  try {
    const response = await fetch("../data/search.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();
    const results = json.data ?? [];

    const dataContainer = document.querySelector(".data-container");
    const resultContainer = document.querySelector(".result-container");
    const searchResultsContainer = document.querySelector(
      ".search__items-container"
    );
    const searchField = document.querySelector(".search-box");
    const searchInput = searchField.querySelector("input");
    const playbackContainer = document.querySelector(".playback__info");
    const audio = document.querySelector("audio");

    // --- playback track and show modal ---

    const addTrackModal = document.querySelector(".add-track-modal");
    const overlay = document.querySelector(".overlay");
    const closeBtn = addTrackModal.querySelector(".close-btn");
    const select = addTrackModal.querySelector("#new-playlist__dropdown");
    const toast = document.querySelector(".toast");
    const defaultFavBtn = document.querySelector("#default-add-to-fav");

    function getCurrentPlaybackTrack() {
      const title =
        playbackContainer
          .querySelector(".playback__episode")
          .textContent.trim() || "";
      const displayedSubtitle = playbackContainer.querySelector('.playback__title').textContent.trim() || "";

      const matched = results.find((item) => item.title === title && (item.artist === displayedSubtitle || item.composer === displayedSubtitle));

      return {
        title,
        artist: matched?.artist ?? displayedSubtitle,
        composer: matched?.composer ?? null,
       };
    }

    function openAddTrackModal() {
      if (!addTrackModal) return;
      refreshPlaylistSelect(select);
      show(addTrackModal);
      addTrackModal.classList.add("flex");
      if (overlay) {
        show(overlay);
      }
    }

    function closeAddTrackModal() {
      if (!addTrackModal) return;
      hide(addTrackModal);
      addTrackModal.classList.remove("flex");
      if (overlay) {
        hide(overlay);
      }
    }

    playbackContainer.addEventListener("click", (e) => {
      if (e.target.closest(".add-to-fav") || e.target === defaultFavBtn) {
        openAddTrackModal();
      }
    });

    closeBtn.addEventListener("click", closeAddTrackModal);

    addTrackModal.addEventListener("submit", (e) => {
      e.preventDefault();
      const selectedPlaylist = select.value;
      const track = getCurrentPlaybackTrack();

      if (!selectedPlaylist || !track.title) return;

      addTrackToPlaylist(selectedPlaylist, track);
      updateAsideTrackCounts();
      closeAddTrackModal();
      searchInput.value = "";

      if (toast) {
        toast.classList.add("flex");
        show(toast);
        setTimeout(() => {
          toast.classList.remove("flex");
          hide(toast);
        }, 3500);
      }
    });

    //   --- searchbox control ---

    function hide(item) {
      item.classList.add("hide");
    }

    function show(item) {
      item.classList.remove("hide");
    }

    // --- filter matches ---

    function handleSearch() {
      const keyword = searchInput.value.trim().toLowerCase();
      if (!keyword) {
        show(dataContainer);
        hide(resultContainer);
        return;
      }

      hide(dataContainer);
      show(resultContainer);

      // --- default playback ---
      playbackContainer.innerHTML = `
          <div class="search__cover-img"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">moon</p>
            <p class="playback__title">shine</p>
          </div>
          <button
            type="button"
            class="add-to-fav"
            id="default-add-to-fav"
            aria-label="Add to favorite"
          ></button>
        `;

      const matches = results.filter((result) => {
        const title = (result.title ?? "").toLowerCase();
        const artist = (result.artist ?? "").toLowerCase();
        const composer = (result.composer ?? "").toLowerCase();

        return (
          title.includes(keyword) ||
          artist.includes(keyword) ||
          composer.includes(keyword)
        );
      });

      if (matches.length === 0) {
        searchResultsContainer.innerHTML = `<div class="no-results">No matching results found...<div class="tear"></div></div>`;
        return;
      }

      searchResultsContainer.innerHTML = matches
        .map(
          (result, index) => `
        <div class="search__item">
                  <div class="list__item-img-title">
                <div class="search__cover-img"></div>
                <div class="list__item-title-artist">
                <p class="list__item-title">
                  ${result.title}
                </p>
                <div class="search__composer-artist">
                <p class="list__item-artist">${result.artist}</p>
                <p class="list__item-artist search__composer">${
                  result.composer ? `- ${result.composer}` : ""
                }</p>
                
                </div></div>
            </div>

            <button type="button" class="play-btn-small" aria-label="Play" data-track-id="${
              result.id ?? index
            }" data-index="${index}"></button></div>
        `
        )
        .join("");
    }

    searchInput.addEventListener("input", handleSearch);
    searchField.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSearch();
    });

    // --- click to play and update playback section ---

    let isPlaying = false;

    searchResultsContainer.addEventListener("click", (e) => {
      const target = e.target.closest(".play-btn-small");
      if (!target) return;
      if (isPlaying === false) {
        audio.src = "../assets/clip/instrumental.mp3";
        target.classList.add("play-btn-small-pause");
        audio.play();
        isPlaying = true;
      } else{
        audio.pause();
        target.classList.remove("play-btn-small-pause");
        isPlaying = false;
      }

      const trackId = target.dataset.trackId;
      const result =
        results.find((item) => String(item.id) === trackId) ??
        results[Number(target.dataset.index)];

      if (!result) return;

      playbackContainer.innerHTML = `
          <div class="search__cover-img"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">${result.title}</p>
            <p class="playback__title">${result.composer ?? result.artist}</p>
          </div>
          <button
            type="button"
            class="add-to-fav"
            aria-label="Add to favorite"
          ></button>
        `;

    });
  } catch (error) {
    console.error("failed to load", error);
  }
}
