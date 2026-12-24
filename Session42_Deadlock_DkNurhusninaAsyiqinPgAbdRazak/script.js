const heroName = document.querySelector("#hero-name");
const heroRole = document.querySelector("#hero-role");
const heroWeapon = document.querySelector("#hero-weapon");
const heroImage = document.querySelector("#hero-image");
const noPhoto = document.querySelector("#no-photo");
const heroTags = document.querySelector("#hero-tags");
const heroAvailability = document.querySelector("#hero-availability");
const heroLore = document.querySelector("#hero-lore");
const toggleLoreBtn = document.querySelector("#toggle-lore-btn");
const card = document.querySelector("#card");
const statusText = document.querySelector("#status");

const noteForm = document.querySelector("#note-form");
const noteInput = document.querySelector("#note-input");
const noteMessage = document.querySelector("#note-message");
const savedNote = document.querySelector("#saved-note");

const statHealth = document.querySelector("#stat-health");
const statStamina = document.querySelector("#stat-stamina");
const statSpeed = document.querySelector("#stat-speed");

const params = new URLSearchParams(window.location.search);
const heroId = Number(params.get("id"));
const noteKey = "hero-note-" + heroId;

let fullLore = "";
let showingAllLore = false;

function showLore() {
    if (fullLore.length <= 260 || showingAllLore) {
        heroLore.textContent = fullLore;
        if (toggleLoreBtn) {
            toggleLoreBtn.hidden = fullLore.length <= 260;
            toggleLoreBtn.textContent = "See less";
        }
        return;
    }

    heroLore.textContent = fullLore.slice(0, 260) + "...";
    if (toggleLoreBtn) {
        toggleLoreBtn.hidden = false;
        toggleLoreBtn.textContent = "See more";
    }
}

function readStat(stat) {
    if (stat && typeof stat.value === "number") {
        return stat.value;
    }
    if (typeof stat === "number") {
        return stat;
    }
    return "N/A";
}

function showNote(text) {
    if (!savedNote) {
        return;
    }
    savedNote.textContent = text ? text : "No saved note yet.";
}

async function loadHero() {
    if (!heroId) {
        statusText.textContent = "Hero not found.";
        return;
    }

    statusText.textContent = "Loading...";

    try {
        const res = await fetch("https://api.deadlock-api.com/v1/assets/heroes");
        if (!res.ok) {
            throw new Error("Failed to fetch");
        }

        const heroes = await res.json();
        const hero = heroes.find(function (item) {
            return item.id === heroId;
        });

        if (!hero) {
            statusText.textContent = "Hero not found.";
            return;
        }

        heroName.textContent = hero.name;

        if (hero.images && hero.images.icon_hero_card_webp) {
            heroImage.src = hero.images.icon_hero_card_webp;
            heroImage.alt = hero.name;
        } else {
            heroImage.hidden = true;
            if (noPhoto) {
                noPhoto.hidden = false;
            }
        }

        heroRole.textContent = hero.description && hero.description.role
            ? hero.description.role
            : "Role TBD";

        if (heroWeapon) {
            heroWeapon.textContent = hero.hero_type || heroRole.textContent || "Unlisted";
        }

        heroAvailability.textContent = hero.player_selectable ? "Playable" : "Unreleased";

        heroTags.innerHTML = "";
        if (hero.tags && hero.tags.length > 0) {
            for (let i = 0; i < hero.tags.length; i++) {
                const chip = document.createElement("span");
                chip.className = "chip";
                chip.textContent = hero.tags[i];
                heroTags.appendChild(chip);
            }
        } else {
            heroTags.textContent = "No tags yet";
        }

        const stats = hero.starting_stats || {};
        statHealth.textContent = readStat(stats.max_health);
        statStamina.textContent = readStat(stats.stamina);
        statSpeed.textContent = readStat(stats.max_move_speed);

        const rawLore = hero.description && hero.description.lore ? hero.description.lore : "";
        fullLore = rawLore.split("<br>").join("\n") || "Backstory not available yet.";
        showingAllLore = false;
        showLore();

        const oldNote = localStorage.getItem(noteKey) || "";
        noteInput.value = oldNote;
        noteMessage.textContent = "";
        showNote(oldNote);

        card.hidden = false;
        statusText.textContent = "";
    } catch (err) {
        console.error(err);
        statusText.textContent = "Could not load hero. Try again.";
    }
}

if (toggleLoreBtn) {
    toggleLoreBtn.addEventListener("click", function () {
        showingAllLore = !showingAllLore;
        showLore();
    });
}

if (noteForm) {
    noteForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const text = noteInput.value.trim();

        if (!text) {
            noteMessage.textContent = "Please write a note first.";
            return;
        }

        localStorage.setItem(noteKey, text);
        noteMessage.textContent = "Note saved!";
        showNote(text);
    });
}

loadHero();
