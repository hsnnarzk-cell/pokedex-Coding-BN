const skills = ["HTML", "CSS", "JavaScript"];
const skillsList = document.getElementById("skills-list");

for (const skill of skills) {
  const li = document.createElement("li");
  li.textContent = skill;
  skillsList.appendChild(li);
}

const skillsCount = document.getElementById("skills-count");
skillsCount.textContent = "I have " + skills.length + " skills.";

const project = {
  title: "Personal Portfolio",
  category: "web",
  description: "A website about me and my work."
};

const projectCard = document.getElementById("project-card");
projectCard.innerHTML =
  "<h3>" + project.title + "</h3>" +
  "<span class='category-label'>Category: " + project.category + "</span>" +
  "<p class='project-desc'>" + project.description + "</p>";

const projects = [
  { title: "Personal Portfolio", category: "web" },
  { title: "Recipe Page", category: "web" },
  { title: "Brand Poster", category: "design" }
];

const webProjects = projects.filter((item) => item.category === "web");
const webProjectsList = document.getElementById("web-projects-list");

for (const webProject of webProjects) {
  const li = document.createElement("li");
  li.textContent = webProject.title;
  webProjectsList.appendChild(li);
}

const greeting = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const visitorName = document.getElementById("visitorName");
const helloBtn = document.getElementById("hello");
const highlightBtn = document.getElementById("highlightBtn");

helloBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name === "") {
    greeting.textContent = "Thanks for visiting!";
    visitorName.textContent = "Thanks for visiting!";
  } else {
    greeting.textContent = "Hello, " + name + "! Thanks for visiting!";
    visitorName.textContent = "Hello, " + name + "! Thanks for visiting.";
  }
});

highlightBtn.addEventListener("click", () => {
  greeting.classList.toggle("highlight");
  visitorName.classList.toggle("highlight");
});

// Session 40 — Task 2: Button filter ("all", "web", "design")
const titleList = document.getElementById("project-titles");
const filterButtons = document.querySelectorAll(".filter-btn");

function showProjects(category) {
  titleList.innerHTML = "";

  for (const item of projects) {
    if (category === "all" || item.category === category) {
      const li = document.createElement("li");
      li.textContent = item.title;
      titleList.appendChild(li);
    }
  }
}

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    showProjects(category);
  });
}

showProjects("all");

const progressInput = document.getElementById("progressInput");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");

progressInput.addEventListener("input", () => {
  const num = Number(progressInput.value);

  if (progressInput.value === "" || num <= 0) {
    statusDot.style.backgroundColor = "gray";
    statusText.textContent = "Not started (0%)";
  } else if (num < 100) {
    statusDot.style.backgroundColor = "orange";
    statusText.textContent = "In progress (" + num + "%)";
  } else {
    statusDot.style.backgroundColor = "green";
    statusText.textContent = "Completed (100%)";
  }
});
