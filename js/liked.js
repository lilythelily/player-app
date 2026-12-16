
// --- fetch local json data for tracks---

export async function fetchTracks() {
  try {
    const response = await fetch("../data/liked.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();

    // --- populate data ---

    const showContainer = document.querySelector(".list__title-panel");
    const newPlaylist = document.createElement("div");
    showContainer.innerHTML = "";

    const totalSeconds = json.data.reduce((sum, song) => {
      const [minutes, seconds] = song.duration.split(":").map(Number);
      return sum + minutes * 60 + seconds;
    }, 0);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const formattedDuration =
      hours > 0 ? `${hours} hr ${minutes}min` : `${minutes}min`;

    newPlaylist.classList.add('list__title-wrapper');
    newPlaylist.innerHTML = `
    <div class="list__title-img-text">
            <div class="list__title-img-liked"></div>
            <div class="list__title-text">
              <p class="list__category">Music</p>
              <h1 class="list__title">Liked Songs</h1>
              <p class="list__author">${json.data.length} tracks · ${formattedDuration}</p>
              </div></div>
              <button type="button" class="play-btn play-all-btn" aria-label="Play All"></button>
    `;
    showContainer.append(newPlaylist);
    const likedTrack = document.querySelector(
      "#total01");
    likedTrack.innerHTML = `${json.data.length} tracks`
    
    const tracksContainer = document.querySelector(
      ".list__item-container"
    );

    json.data.forEach((track) => {
      const newTrack = document.createElement("div");
      newTrack.innerHTML = "";
      newTrack.innerHTML = `
          <div class="list__item">
              <div class="list__item-img-title">
                <div class="list__item-img list__item-img-song" style="background-image: url('${track.coverUrl}')"></div>
                <div class="list__item-title-artist">
                <p class="list__item-title">
                  ${track.title}
                </p>
                <p class="list__item-artist">${track.artist}</p></div>
            </div>
            <div class="list__item-btns">
                  <p class="list__item-duration">${track.duration}</p>
            <button type="button" class="play-btn-small" aria-label="Play"></button>
            <button type="button" class="remove delete" aria-label="Remove from list"></button></div>
          </div>

      `;

      tracksContainer.append(newTrack);
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}

// fetchTracks();


