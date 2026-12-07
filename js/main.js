
const artworkList = document.querySelector("#artworkList");

// Display artwork cards

function renderArtworks() {

    for (let artwork of artworks) {

        artworkList.innerHTML += `
            <div class="md:col-6 lg:col-3 artwork-column">
                <article class="card artwork-card">

                    <img class="artwork-image"
                        src="${artwork.image}"
                        alt="${artwork.title} by ${artwork.artist}">

                    <p class="artwork-category">
                        ${artwork.category}
                    </p>

                    <h3>${artwork.title}</h3>
                    <p class="artwork-artist">
                        ${artwork.artist}, ${artwork.year}
                    </p>

                    <p>${artwork.description}</p>

                    <div class="card-buttons">
                        <a href="detail.html"
                            class="btn-solid theme-primary">
                            Details
                        </a>

                        <button type="button"
                            class="btn-outline theme-primary save-button"
                            aria-pressed="false">
                            Save
                        </button>
                    </div>
                </article>
            </div>
        `;
    }
}

if (artworkList) {
    renderArtworks();
}
