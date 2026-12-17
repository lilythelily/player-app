// --- fetch local json data for classical library---

export async function fetchClassicalLibrary() {
  try {
    const response = await fetch("../data/classical.json");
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
                  <div class="library__card-wrapper">
            <div class="library__card-img library__card-img-tag" style="background-image: url('${list.coverUrl}')"></div>
            <div class="library__title-details">
              <p class="library__card-title">${list.title}</p>
              <p class="library__card-details" id="total01">${list.composer}</p>
            </div>
          </div>

      `;

      libraryContainer.append(newList);
    });
  } catch (error) {
    console.error("failed to load", error);
  }
}
