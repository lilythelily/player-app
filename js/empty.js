
// --- fetch local json data for tracks---

export async function emptyContainer() {
  

    const showContainer = document.querySelector(".list__title-panel");
    const newPlaylist = document.createElement("div");
    showContainer.innerHTML = "";

    

    newPlaylist.classList.add('list__title-wrapper');
    newPlaylist.innerHTML = `
    <div class="list__title-img-text">
            <div class="list__title-img-classical"></div>
            <div class="list__title-text">
              <p class="list__category">Music</p>
              <h1 class="list__title">Classical</h1>
              <p class="list__author">0 track</p>
              </div></div>
              <button type="button" class="play-btn play-all-btn" aria-label="Play All"></button>
    `;
  
      const newTrack = document.createElement("div");
      newTrack.innerHTML = "";
      newTrack.innerHTML = `
          <div class="list__item">
              <div class="list__item-img-title">
                <div class="list__item-img list__item-img-song"></div>
                <div class="list__item-title-artist">
                <p class="list__item-title">
                  -
                </p>
                <p class="list__item-artist">-</p></div>
            </div>
            <div class="list__item-btns">
                  <p class="list__item-duration">-</p>
            <button type="button" class="play-btn-small" aria-label="Play"></button>
            <button type="button" class="remove delete" aria-label="Remove from list"></button></div>
          </div>

      `;

}




