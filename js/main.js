
const artworkList = document.querySelector("#artworkList");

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

const themeButton = document.querySelector("#themeButton");

function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-bs-theme");

    if (currentTheme === "light") {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        themeButton.textContent = "Light Mode";
        themeButton.setAttribute("aria-pressed", "true");

    } else {
        document.documentElement.setAttribute("data-bs-theme", "light");
        themeButton.textContent = "Dark Mode";
        themeButton.setAttribute("aria-pressed", "false");
    }
}

if (themeButton) {
    themeButton.addEventListener("click", toggleTheme);
}

const saveButtons = document.querySelectorAll(".save-button");
const savedCount = document.querySelector("#savedCount");

let saved = 0;

for (let button of saveButtons) {
    button.addEventListener("click", function () {

        if (button.textContent.trim() === "Save") {
            button.textContent = "Saved";
            button.classList.remove("btn-outline");
            button.classList.add("btn-solid");
            button.setAttribute("aria-pressed", "true");

            saved++;

        } else {
            button.textContent = "Save";
            button.classList.remove("btn-solid");
            button.classList.add("btn-outline");
            button.setAttribute("aria-pressed", "false");

            saved--;
        }
        savedCount.textContent = saved;
    });
}

const readMoreButton = document.querySelector("#readMoreButton");
const extraText = document.querySelector("#extraText");

function toggleReadMore() {

    if (extraText.hidden === true) {
        extraText.hidden = false;
        readMoreButton.textContent = "Show Less";
        readMoreButton.setAttribute("aria-expanded", "true");

    } else {
        extraText.hidden = true;
        readMoreButton.textContent = "Read More";
        readMoreButton.setAttribute("aria-expanded", "false");
    }
}

if (readMoreButton && extraText) {
    readMoreButton.addEventListener("click", toggleReadMore);
}

const message = document.querySelector("#message");
const characterCounter = document.querySelector("#characterCounter");

function updateCharacterCounter() {

    const characterCount = message.value.length;

    characterCounter.textContent =
        characterCount + " / 500 characters";
}

if (message && characterCounter) {
    message.addEventListener("input", updateCharacterCounter);
}

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

function submitForm(event) {

    event.preventDefault();

    formMessage.textContent =
        "Thank you! This is a demo form. No message was sent.";

    contactForm.reset();

    updateCharacterCounter();
}

if (contactForm && formMessage && message && characterCounter) {
    contactForm.addEventListener("submit", submitForm);
}
