

// --- fetch local json data ---

export async function fetchJson() {
  try {
    const response = await fetch("../data/podcast.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();

      // --- populate data ---
    
    const showContainer = document.querySelector(".list__title-panel");
    showContainer.innerHTML = "";
    const newProgram = document.createElement("div");
       newProgram.classList.add("list__title-wrapper");
    newProgram.innerHTML = `
      <div class="list__title-img-text">
            <div class="list__title-img"></div>
            <div class="list__title-text">
              <p class="list__category">Podcast</p>
              <h1 class="list__title">${json.data[0].show}</h1>
              <p class="list__author">${json.data[0].creator}</p>
            </div></div>
      
          <div class="remove"></div>
`;
    showContainer.append(newProgram);
    const showCount = document.querySelector("#total02");
    showCount.innerHTML = `${json.data.length} shows`;
    
    const targetShow = json.data.find((podcast) => podcast.id === 1);
    const episodeContainer = document.querySelector(".list__item-container")
   
    
    if (targetShow && episodeContainer) {

      targetShow.episodes.forEach((episode) => {
        const newEpisode = document.createElement("div");
        newEpisode.innerHTML = "";
        newEpisode.innerHTML = `
          <div class="list__item">
            <div class="list__item-info-wrapper">
              <div class="list__item-img-title">
                <div class="list__item-img"></div>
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

        episodeContainer.append(newEpisode);

        // --- play button control ---
        const smallPlayBtns = document.querySelectorAll(".play-btn");
        const audio = document.querySelector("audio");
        let playingSmall = false;

        smallPlayBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            audio.src="../assets/clip/podcast.mp3"
            if (playingSmall == false) {
              btn.classList.add("pause-btn");
              audio.play();
              playingSmall = true;
            } else {
              btn.classList.remove("pause-btn");
              audio.pause();
              playingSmall = false;
            }
          });
        });

        // ---  click track & update playback section ---

        const playbackContainer = document.querySelector(".playback__info");

        newEpisode.addEventListener("click", () => {
          playbackContainer.innerHTML = `
        <div class="list__item-img playback__img" style="background-image: url('${json.data[0].coverUrl}')"></div>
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
      });
    };
  } catch (error) {
    console.error("failed to load", error);
  }
}


// fetchJson();
