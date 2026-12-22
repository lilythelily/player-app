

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

    //   --- searchbox control ---

    function hide(item) {
      item.classList.add("hide");
    }

    function show(item) {
      item.classList.remove("hide");
    }
    // playbackContainer.innerHTML = "";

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
      } else {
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

      // --- add track to list---

      const addBtn = playbackContainer.querySelector(".add-to-fav");
      const addTrackModal = document.querySelector(".add-track-modal");
      const closeBtn = addTrackModal.querySelector(".close-btn");
      const select = addTrackModal.querySelector("#new-playlist__dropdown");

      addBtn.addEventListener("click", () => {
        show(addTrackModal);
        addTrackModal.classList.add("flex");
      });

      addTrackModal.addEventListener("submit", (e) => {
        e.preventDefault();
        console.log(select.value);
        if (e.target === closeBtn) {
          hide(addTrackModal);
          addTrackModal.classList.remove("flex");
        } 
      });
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}
