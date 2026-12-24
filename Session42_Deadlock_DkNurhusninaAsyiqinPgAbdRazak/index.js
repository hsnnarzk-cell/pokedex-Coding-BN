const heroList = document.querySelector("#hero-list");
const searchInput = document.querySelector("#search-input");
const releasedBtn = document.querySelector("#released-btn");
const resetBtn = document.querySelector("#reset-btn");
const statusText = document.querySelector("#status");
const countText = document.querySelector("#count");

let allHeroes = [];
let onlyReleased = false;

function isReleasedHero(hero) {
    if (hero.player_selectable === true) {
        return true;
    }
    return false;
}

function getHeroImageUrl(hero) {
    if (hero.images && hero.images.icon_hero_card_webp) {
        return hero.images.icon_hero_card_webp;
    }
    return "";
}

function showHeroes(list) {
    heroList.innerHTML = "";

    if (onlyReleased) {
        countText.textContent = list.length + " released heroes";
    } else {
        countText.textContent = list.length + " of " + allHeroes.length + " heroes";
    }

    if (list.length === 0) {
        statusText.textContent = "No matching heroes.";
        return;
    }

    statusText.textContent = "";

    for (let i = 0; i < list.length; i++) {
        const hero = list[i];

        const card = document.createElement("div");
        card.className = "hero-card";

        const imageUrl = getHeroImageUrl(hero);
        if (imageUrl !== "") {
            const img = document.createElement("img");
            img.src = imageUrl;
            img.alt = hero.name;
            card.appendChild(img);
        } else {
            const noPhoto = document.createElement("div");
            noPhoto.className = "no-photo";
            noPhoto.textContent = "No photo yet";
            card.appendChild(noPhoto);
        }

        const name = document.createElement("p");
        name.className = "hero-name";
        name.textContent = hero.name;

        const tag = document.createElement("p");
        tag.className = "tag";
        tag.textContent = hero.hero_type || "Role TBD";
        if (!isReleasedHero(hero)) {
            tag.textContent = tag.textContent + " · Unreleased";
        }

        const link = document.createElement("a");
        link.href = "hero.html?id=" + hero.id;
        link.textContent = "View details";

        const overlay = document.createElement("div");
        overlay.className = "card-overlay";

        const overlayTitle = document.createElement("p");
        overlayTitle.className = "overlay-title";
        overlayTitle.textContent = hero.name;

        const summaryList = document.createElement("ul");
        summaryList.className = "overlay-list";

        const roleText = hero.hero_type || "Role TBD";
        const statusTextValue = isReleasedHero(hero) ? "Playable" : "Unreleased";
        const health = hero.starting_stats && hero.starting_stats.max_health
            ? hero.starting_stats.max_health.value
            : "-";

        const points = [
            "Role: " + roleText,
            "Status: " + statusTextValue,
            "Max Health: " + health
        ];

        for (let j = 0; j < points.length; j++) {
            const li = document.createElement("li");
            li.textContent = points[j];
            summaryList.appendChild(li);
        }

        const overlayLink = document.createElement("a");
        overlayLink.href = "hero.html?id=" + hero.id;
        overlayLink.className = "overlay-btn";
        overlayLink.textContent = "View details";

        overlay.appendChild(overlayTitle);
        overlay.appendChild(summaryList);
        overlay.appendChild(overlayLink);

        card.appendChild(name);
        card.appendChild(tag);
        card.appendChild(link);
        card.appendChild(overlay);
        heroList.appendChild(card);
    }
}

function applyFilters() {
    const text = searchInput.value.toLowerCase();

    const matches = allHeroes.filter(hero => {
        const role = (hero.hero_type || "").toLowerCase();
        const matchesText = hero.name.toLowerCase().includes(text) || role.includes(text);
        const matchesReleased = !onlyReleased || isReleasedHero(hero);
        return matchesText && matchesReleased;
    });

    showHeroes(matches);
}

async function getHeroes() {
    statusText.textContent = "Loading...";

    try {
        const response = await fetch("https://api.deadlock-api.com/v1/assets/heroes");
        if (!response.ok) {
            throw new Error("Request failed");
        }
        allHeroes = await response.json();
        console.log(allHeroes[0]);
        showHeroes(allHeroes);
    } catch (error) {
        console.error(error);
        statusText.textContent = "Could not load heroes. Try again.";
    }
}

searchInput.addEventListener("input", applyFilters);

releasedBtn.addEventListener("click", () => {
    onlyReleased = !onlyReleased;
    releasedBtn.classList.toggle("active", onlyReleased);
    applyFilters();
});

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    onlyReleased = false;
    releasedBtn.classList.remove("active");
    showHeroes(allHeroes);
});

getHeroes();
