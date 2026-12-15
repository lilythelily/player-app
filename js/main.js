"use strict";

// ---create a new playlist ---

const playlistModal = document.querySelector(".new-playlist-modal");
const playlistBtn = document.querySelector("#create-library-btn");
const overlay = document.querySelector(".overlay");
const closePlaylistBtn = playlistModal.querySelector(".close-btn");
const newlistInput = playlistModal.querySelector("input");
const errorMsg = playlistModal.querySelector("small");
const libraryContainer = document.querySelector(".library__card-container");
const toast = document.querySelector(".toast");

function hide(item) {
  item.classList.add("hide");
}

function show(item) {
  item.classList.remove("hide");
}

function openModal() {
  show(playlistModal);
  playlistModal.classList.add("flex");
  show(overlay);
  newlistInput.value = "";
}

function closeModal() {
  hide(playlistModal);
  playlistModal.classList.remove("flex");
  hide(overlay);
  hide(errorMsg);
}

// --- toggle success toast ---

function showToast() {
  toast.classList.add("flex");
  show(toast);
}

function hideToast() {
  toast.classList.remove("flex");
  hide(toast);
}

playlistBtn.addEventListener("click", openModal);
closePlaylistBtn.addEventListener("click", closeModal);

    // --- append to list ---

    function renderPlaylists() {
        items.forEach((title) => {
            const newPlaylistCard = document.createElement('div');
          newPlaylistCard.innerHTML = `
                 <div class="library__card-wrapper">
                     <div class="library__card-img library__card-img-new"></div>
                     <div class="library__title-details">
                       <p class="library__card-title">${title}</p>
                       <p class="library__card-details">0 song(s)</p>
                     </div>
                   </div>
                 `;
          libraryContainer.append(newPlaylistCard);
        });
   }
    
  //   libraryContainer.innerHTML = "";

//   storedPlayLists.forEach((title) => {
//     const playlistCard = document.createElement("div");
//     playlistCard.innerHTML = `
//         <div class="library__card-wrapper">
//             <div class="library__card-img library__card-img-new"></div>
//             <div class="library__title-details">
//               <p class="library__card-title">${title}</p>
//               <p class="library__card-details">56 songs</p>
//             </div>
//           </div>
//         `;
//     libraryContainer.append(playlistCard);
//   });

let items = JSON.parse(localStorage.getItem('listTitle')) || [];
renderPlaylists();

playlistModal.addEventListener("submit", (e) => {
  e.preventDefault();
  const newValue = newlistInput.value.trim();
  if (newValue === "") {
    show(errorMsg);
    return;
  }

    const savedData = JSON.parse(localStorage.getItem("listTitle")) || [];
    savedData.push(newValue);
    items = savedData;
    localStorage.setItem("listTitle", JSON.stringify(items));
    renderPlaylists();


  // --- modal display control ---
  closeModal();
  showToast();
  setTimeout(() => {
    hideToast();
  }, 3500);
});

// --- 📌load ---
// document.addEventListener("DOMContentLoaded", loadPlaylists);

// --- add to left panel ---

// newPlaylistCard.innerHTML = `
// <div class="library__card-wrapper">
//             <div class="library__card-img library__card-img-new"></div>
//             <div class="library__title-details">
//               <p class="library__card-title">${newTitle}</p>
//               <p class="library__card-details">56 songs</p>
//             </div>
//           </div>
// `;
