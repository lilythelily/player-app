
const TITLES_KEY = "listTitle";
const TRACKS_KEY = "playlistTracks";
export const DEFAULT_PLAYLISTS = [
  "Liked Songs",
  "Podcast",
  "J-Pop",
  "Classical",
];

export function getPlaylistTitles() {
  const saved = JSON.parse(localStorage.getItem(TITLES_KEY)) || [];
  return [...new Set([...DEFAULT_PLAYLISTS, ...saved])];
}

export function getPlaylistTracksMap() {
  return JSON.parse(localStorage.getItem(TRACKS_KEY)) || {};
}

export function addTrackToPlaylist(playlistName, track) {
  const map = getPlaylistTracksMap();
    const list = map[playlistName] || [];
    
    const normalizedTrack = {
        title: track.title,
        artist: track.artist ?? track.subtitle ?? "",
        composer: track.composer ?? null,
    }

  const exists = list.some(
    (item) => item.title === normalizedTrack.title && (item.artist ?? item.subtitle ?? "") === normalizedTrack.artist
  );
  if (!exists) {
    list.push(track);
    map[playlistName] = list;
    localStorage.setItem(TRACKS_KEY, JSON.stringify(map));
  }

  return list;
}

export function refreshPlaylistSelect(selectEl) {
  if (!selectEl) return;
  const options = getPlaylistTitles();
  selectEl.innerHTML = "";

  options.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    selectEl.append(opt);
  });
}

export function updateAsideTrackCounts() {
  const map = getPlaylistTracksMap();
  const cards = document.querySelectorAll(
    "aside.library .library__card-wrapper"
  );

  cards.forEach((card) => {
    const titleEl = card.querySelector(".library__card-title");
    const detailsEl = card.querySelector(".library__card-details");
    if (!titleEl || !detailsEl || detailsEl.id) return; 
    const name = titleEl.textContent.trim();
    const count = (map[name] || []).length;
    detailsEl.textContent = `${count} track(s)`;
  });
}
