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
              <div class="creator-minus">
              <p class="library__card-details" id="total01">${list.creator}</p><div class="minus-btn"></div></div>
            </div>
          </div>

      `;

      libraryContainer.append(newList);

     
      function hide(item) {
        item.classList.add("hide");
      }

      function show(item) {
        item.classList.remove("hide");
      }

      // --- remove from the list ---

      libraryContainer.addEventListener('click', (e) => {
        const card = e.target.closest("[data-show-id]");
        const deleteBtn = e.target.closest('.minus-btn');
         const deleteToast = document.querySelector(".delete-toast");
         const successToast = document.querySelector(".toast");

        if (!card) return;
        renderShow(card.dataset.showId);
        if (e.target === deleteBtn) {
          show(deleteToast);
        }
   deleteToast.addEventListener("click", (e) => {
     const confirmBtn = deleteToast.querySelector(".delete-btn");
     const cancelBtn = deleteToast.querySelector(".cancel-btn");
     if (e.target === confirmBtn) {
       hide(card)
       hide(deleteToast);
       show(successToast);
       successToast.classList.add("flex");
       setTimeout(() => {
         hide(successToast);
       }, 3500);
     } else if (e.target === cancelBtn) {
       hide(deleteToast);
     }
   });

        });
        fetchPodcast();
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}
