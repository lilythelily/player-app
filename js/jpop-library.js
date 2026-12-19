// --- fetch local json data for jpop library---

export async function fetchJpopLibrary() {
  try {
    const response = await fetch("../data/j-pop.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();
    const tracks = json.data ?? [];

    // --- populate data ---

    const libraryContainer = document.querySelector(".library__card-container");
    const playbackContainer = document.querySelector(".playback__info");
    const audio = document.querySelector("audio");
    libraryContainer.innerHTML = "";

    tracks.forEach((track, index) => {
      const newList = document.createElement("div");
      newList.innerHTML = "";
      newList.innerHTML = `
                  <div class="library__card-wrapper" data-track-id="${
                    track.id ?? index
                  }" data-index="${index}">
            <div class="library__card-img library__card-img-tag" style="background-image: url('${
              track.coverUrl
            }')"></div>
            <div class="library__title-details">
              <p class="library__card-title">${track.title}</p>
              <p class="library__card-details" id="total01">${track.artist}</p>
            </div>
          </div>

      `;

      libraryContainer.append(newList);
    });

    // --- click card to play audio clip ---

    let isPlaying = false;

    libraryContainer.addEventListener("click", (e) => {
      if (isPlaying === false) {
         audio.src = "../assets/clip/instrumental.mp3";
        audio.play();
        isPlaying = true;
      } else {
        audio.pause();
        isPlaying = false;
      }
      const card = e.target.closest(".library__card-wrapper");
      if (!card) return;

      const trackId = card.dataset.trackId;
      const track =
        tracks.find((item) => String(item.id) === trackId) ??
        tracks[Number(card.dataset.index)];

      if (!track) return;

      playbackContainer.innerHTML = `
          <div class="list__item-img playback__img" style="background-image: url('${track.coverUrl}')"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">${track.title}</p>
            <p class="playback__title">${track.artist}</p>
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
