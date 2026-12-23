
export function emptyList() {

  const showContainer = document.querySelector(".list__title-panel");
  const newPlaylist = document.createElement("div");
  showContainer.innerHTML = "";


  newPlaylist.classList.add("list__title-wrapper");
  newPlaylist.innerHTML = `
    <div class="list__title-img-text">
            <div class="list__title-img-liked"></div>
            <div class="list__title-text">
              <p class="list__category">Music</p>
              <h1 class="list__title">Liked Songs</h1>
              <p class="list__author">- tracks · -</p>
              </div></div>
              <button type="button" class="play-all-btn" aria-label="Play All"></button>
    `;

  // --- play button control ---
  // const playAllBtn = document.querySelector(".play-all-btn");
  // const audio = document.querySelector("audio");
  // let playing = false;

  // playAllBtn.addEventListener("click", () => {
  //   audio.src = "../assets/clip/instrumental.mp3";
  //   if (playing == false) {
  //     playAllBtn.classList.add("pause-btn");
  //     audio.play();
  //     playing = true;
  //   } else {
  //     playAllBtn.classList.remove("pause-btn");
  //     audio.pause();
  //     playing = false;
  //   }
  // });

  const tracksContainer = document.querySelector(".list__item-container");
  tracksContainer.innerHTML = "";

tracksContainer.innerHTML = `
         <div class="no-results">No track... Let's add something new!</div>
      `;



  // --- play button control ---
  const smallPlayBtns = document.querySelectorAll(".play-btn-small");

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
  })
}