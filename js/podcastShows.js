// --- fetch podcast shows data ---

let podcastData = [];
let currentShowId = 1;
let audioInitialized = false;

export async function fetchPodcast(defaultShowId = 1) {
  try {
    const response = await fetch("../data/podcast.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();
    podcastData = json.data ?? [];

    // --- populate data ---

    const showCount = document.querySelector("#total02");
    if (showCount) {
      showCount.innerHTML = `${json.data.length} shows`;
    }
    setupAudioControls();
    renderShow(defaultShowId);
  } catch (error) {
    console.error("failed to load", error);
  }
}

export function renderShow(showId) {
  const show = podcastData.find((item) => item.id === Number(showId));
  if (!show) return;
  currentShowId = show.id;
  renderShowHeader(show);
  renderEpisodes(show);
}

function renderShowHeader(show) {
  const showContainer = document.querySelector(".list__title-panel");
  if (!showContainer) return;

  showContainer.innerHTML = "";
  const newProgram = document.createElement("div");
  newProgram.classList.add("list__title-wrapper");
  newProgram.innerHTML = `
      <div class="list__title-img-text">
            <div class="list__title-img" style="background-image: url('${show.coverUrl}')"></div>
            <div class="list__title-text">
              <p class="list__category">Podcast</p>
              <h1 class="list__title">${show.show}</h1>
              <p class="list__author">${show.creator}</p>
            </div></div>
    
`;
  showContainer.append(newProgram);
}

function renderEpisodes(show) {
  const episodeContainer = document.querySelector(".list__item-container");
  if (!episodeContainer) return;

  episodeContainer.innerHTML = "";
  const playbackContainer = document.querySelector(".playback__info");

  show.episodes.forEach((episode) => {
    const newEpisode = document.createElement("div");
    newEpisode.innerHTML = "";
    newEpisode.innerHTML = `
          <div class="list__item">
            <div class="list__item-info-wrapper">
              <div class="list__item-img-title">
                <div class="list__item-img" style="background-image: url('${
                  podcastData[currentShowId - 1].coverUrl
                }')"></div>
                <p class="list__item-title">
                  ${episode.title}</p>
              </div>
              <div class="list__item-text-wrapper">
                <p class="list__item-desc">
                  ${episode.description}
                </p>
                <div class="icon-date">
                  <div class="list__item-calendar"></div>
                  <p class="list__item-date">${episode.date}</p>
                </div>
              </div>
            </div>
            <button type="button" class="play-btn" aria-label="Play"></button>
          </div>
          `;

    // --- update playback section ---
    newEpisode.addEventListener("click", (e) => {
      if (e.target.closest(".play-btn")) return;
      if (!playbackContainer) return;

      playbackContainer.innerHTML = `
        <div class="list__item-img playback__img" style="background-image: url('${
          podcastData[currentShowId - 1].coverUrl
        }')"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">${episode.title}</p>
            <p class="playback__title">${episode.date}</p>
          </div>
          <button
            type="button"
            class="add-to-fav"
            aria-label="Add to favorite"
          ></button>
        `;
    });
    episodeContainer.append(newEpisode);
  });
}

function setupAudioControls() {
  if (audioInitialized) return;
  audioInitialized = true;

  const episodeContainer = document.querySelector(".list__item-container");
  const audio = document.querySelector("audio");
  if (!episodeContainer || !audio) return;

  let activeBtn = null;

  episodeContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".play-btn");
    if (!btn) return;

    if (activeBtn === btn && !audio.paused) {
      audio.pause();
      btn.classList.remove("pause-btn");
      activeBtn = null;
      return;
    }

    if (activeBtn) {
      activeBtn.classList.remove("pause-btn");
    }

    audio.src = "../assets/clip/podcast.mp3";
    audio.play();
    btn.classList.add("pause-btn");
    activeBtn = btn;
  });

  audio.addEventListener("ended", () => {
    if (activeBtn) {
      activeBtn.classList.remove("pause-btn");
      activeBtn = null;
    }
  });
}
