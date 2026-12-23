// --- fetch local json data for classical tracks---

export async function fetchClassical() {
  try {
    const response = await fetch("../data/classical.json");
    if (!response.ok) {
      throw new Error(`failed to fetch: ${response.status}`);
    }
    const json = await response.json();

    // --- populate data ---

    const showContainer = document.querySelector(".list__title-panel");
    const newPlaylist = document.createElement("div");
    showContainer.innerHTML = "";

    newPlaylist.classList.add("list__title-wrapper");
    newPlaylist.innerHTML = `
    <div class="list__title-img-text">
            <div class="list__title-img-classical"></div>
            <div class="list__title-text">
              <p class="list__category">Music</p>
              <h1 class="list__title">Classical</h1>
              <p class="list__author">${json.data.length} tracks</p>
              </div></div>
              <button type="button" class="play-all-btn" aria-label="Play All"></button>
    `;
    showContainer.append(newPlaylist);
    const classicalCount = document.querySelector("#total04");
    classicalCount.innerHTML = `${json.data.length} tracks`;

    // --- play button control ---
    const playAllBtn = document.querySelector(".play-all-btn");
    const audio = document.querySelector("audio");
    let playingClassical = false;

    playAllBtn.addEventListener("click", () => {
      audio.src = "../assets/clip/instrumental.mp3";
      if (playingClassical == false) {
        playAllBtn.classList.add("pause-btn");
        audio.play();
        playingClassical = true;
      } else {
        playAllBtn.classList.remove("pause-btn");
        audio.pause();
        playingClassical = false;
      }
    });

    const tracksContainer = document.querySelector(".list__item-container");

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
                <p class="list__item-artist">${track.composer}</p></div>
            </div>
            <div class="list__item-btns">
                  <p class="list__item-duration">${track.artist}</p>
            <button type="button" class="play-btn-small" aria-label="Play"></button>
            <button type="button" class="remove delete" aria-label="Remove from list"></button></div>
          </div>

      `;

      tracksContainer.append(newTrack);

      // --- play button control ---
      const smallPlayBtns = document.querySelectorAll(".play-btn-small");
      const audio = document.querySelector("audio");
      let playingSmall = false;

      smallPlayBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.src = "../assets/clip/instrumental.mp3";
          if (playingSmall == false) {
            btn.classList.add("play-btn-small-pause");
            audio.play();
            playingSmall = true;
          } else {
            btn.classList.remove("play-btn-small-pause");
            audio.pause();
            playingSmall = false;
          }
        });
      });

      // ---  click track & update playback section ---

      const playbackContainer = document.querySelector(".playback__info");

      newTrack.addEventListener("click", () => {
        playbackContainer.innerHTML = `
        <div class="list__item-img playback__img" style="background-image: url('${track.coverUrl}')"></div>
          <div class="playback__text-wrapper">
            <p class="playback__episode">${track.title}</p>
            <p class="playback__title">${track.composer}</p>
          </div>
        `;
      });

      // ---delete from the list ---

      const deleteToast = document.querySelector(".delete-toast");
      const removeBtn = deleteToast.querySelector(".delete-btn");
      const cancelBtn = deleteToast.querySelector(".cancel-btn");

      function show(item) {
        item.classList.remove("hide");
      }
      function hide(item) {
        item.classList.add("hide");
      }

      tracksContainer.addEventListener("click", (e) => {
        const deleteBtn = e.target.closest(".delete");
        if (deleteBtn) {
          const targetCard = deleteBtn.closest(".list__item");
          if (targetCard) {
            show(deleteToast);
            deleteToast.addEventListener("click", (e) => {
              if (e.target === removeBtn) {
                hide(targetCard);
                hide(deleteToast);
              } else if (e.target === cancelBtn) {
                hide(deleteToast);
              }
            });
          }
          return;
        }
      });
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}

// fetchJPop();
