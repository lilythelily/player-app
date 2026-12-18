import { fetchPodcast } from "./podcastShows.js";
import { renderShow } from "./podcastShows.js";

// --- fetch local json data for podcast library---

export async function fetchPodcastLibrary() {
  try {
    const response = await fetch("../data/podcast.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();

    // --- populate data ---

    const libraryContainer = document.querySelector(".library__card-container");
    libraryContainer.innerHTML = "";

    json.data.forEach((list) => {
      const newList = document.createElement("div");
      newList.innerHTML = "";
      newList.innerHTML = `
                  <div class="library__card-wrapper" role="button" data-show-id=${list.id} >
            <div class="library__card-img library__card-img-tag" style="background-image: url('${list.coverUrl}')"></div>
            <div class="library__title-details">
              <p class="library__card-title">${list.show}</p>
              <p class="library__card-details" id="total01">${list.creator}</p>
            </div>
          </div>

      `;

      libraryContainer.append(newList);

      libraryContainer.addEventListener('click', (e) => {
        const card = e.target.closest("[data-show-id]");
        if (!card) return;
        renderShow(card.dataset.showId);
      });
      fetchPodcast();
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}
