const zeldaApi = "https://zelda.fanapis.com/api/characters";

const form = document.querySelector("#search-app form");
const input = document.getElementById("zelda-search");
const lastSearch = localStorage.getItem("lastSearch");
const lastSearchSection = document.getElementById("lastSearch-section");
const infoSection = document.getElementById("zelda-info");

const headerSection = document.getElementById("header-section");
const dekuTree = document.getElementById("deku-tree");
const headerText = document.getElementById("header");
const descText = document.getElementById("desc");
const originalText = descText.innerText;

const previousSearch = localStorage.getItem("lastSearch");

if (previousSearch) {
    lastSearchSection.innerHTML = `<p class="previous-search-title">Previous Search:</p>
    <p>${previousSearch}</p>`;
    lastSearchSection.style.display = "block";
} else {
    lastSearchSection.style.display = "none";
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let userQuery = input.value.trim();

    if (!userQuery) return;

    const previousSearch = localStorage.getItem("lastSearch");
    if (previousSearch) {
        lastSearchSection.innerHTML = `<p class="previous-search-title">Previous Search:</p>
        <p>${previousSearch}</p>`;
    } else {
        lastSearchSection.style.display = "none";
    }

    localStorage.setItem("lastSearch", userQuery);

    if (userQuery.toLowerCase() === "burn") {
        headerSection.style.backgroundImage = "linear-gradient(to bottom, darkred, #B3CD79)";
        dekuTree.src = "dekutree-fire.jpg";
        headerText.style.color = "black"
        headerText.textContent = "The Great Deku Tree is burning!";
        descText.textContent = "AAAAAAAAAAAAAAAAAAAAAAA WHY DID YOU DO THAT";

        input.value = "";

        return;
    }

    userQuery = userQuery.charAt(0).toUpperCase() + userQuery.slice(1).toLowerCase();
    infoSection.innerHTML = "";
    input.value = "";

    try {
        const response = await fetch(
            `${zeldaApi}?name=${userQuery}`
        );

        const data = await response.json();

        if (!response.ok || data.data.length === 0) {
            descText.textContent = `I am not familiar with that character.
                (Character not found)`;
            return;
        } 

        data.data.forEach(function(character) {

            descText.textContent = "My wisdom is vast and my roots run deep. Ask about any Legend of Zelda character below and I shall give you the information you seek.";

            const { name, gender, race, description } = character;

            infoSection.innerHTML += `
                <div id="found-info">
                    <h2 class="chara-name">${name}</h2>
                    <p class="chara-gender">Gender:</p> <p class="text">${gender}</p>
                    <p class="chara-race">Race:</p> <p class="text">${race}</p>
                    <p class="chara-desc">Description:</p> <p class="text">${description}</p>
                </div>`;

        });
    } catch (error) {
        descText.textContent = `I am not familiar with that character.
            (Character not found)`;
    }
});

