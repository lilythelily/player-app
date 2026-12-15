"use strict";

// --- fetch local json data ---

async function fetchJson() {
  try {
    const response = await fetch("../data/podcast.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();

      // --- populate data ---
      
    //   ---📌episodes from other shows are displayed as well! --- 

    const showContainer = document.querySelector(".list__title-panel");
    const newProgram = document.createElement("div");

    newProgram.innerHTML = `

          <div class="list__title-wrapper">
            <div class="list__title-img"></div>
            <div class="list__title-text">
              <p class="list__category">Podcast</p>
              <h1 class="list__title">${json.data[0].show}</h1>
              <p class="list__author">${json.data[0].creator}</p>
            </div>
          </div>
          <div class="remove"></div>


`;
    showContainer.append(newProgram);

    json.data.forEach((podcast) => {
      podcast.episodes.forEach((episodes) => {
        const episodeContainer = document.querySelector(
          ".list__item-container"
        );
        const newEpisode = document.createElement("div");
        console.log(episodes.title);

        newEpisode.innerHTML = `
          <div class="list__item">
            <div class="list__item-info-wrapper">
              <div class="list__item-img-title">
                <div class="list__item-img"></div>
                <p class="list__item-title">
                  ${episodes.title}
              </div>
              <div class="list__item-text-wrapper">
                <p class="list__item-desc">
                  ${episodes.description}
                </p>
                <div class="icon-date">
                  <div class="list__item-calendar"></div>
                  <p class="list__item-date">${episodes.date}</p>
                </div>
              </div>
            </div>
            <button type="button" class="play-btn" aria-label="Play"></button>
          </div>
          `;

        episodeContainer.append(newEpisode);
      });
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}

fetchJson();
