const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#feedback");
const messageInput = document.querySelector("#message");
const count = document.querySelector("#count");
const themeButton = document.querySelector("#theme");
const subjectInput = document.querySelector("#subject");
const textSizeButton = document.querySelector("#text-size")
// const subject = subjectInput.value.trim();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  count.textContent = "";

  if (subjectInput.value.trim().length < 5) {
    feedback.textContent = "Subject must be at least 5 characters.";
    subjectInput.focus();
    return;
  }

  if (messageInput.value.length < 10) {
    feedback.textContent = "Use at least 10 characters.";
    messageInput.focus();
    return;
  }

  feedback.textContent = "Preview ready. Nothing was sent.";
  count.textContent = "Message characters: " + messageInput.value.length;
});

// load the saved theme
if (localStorage.getItem("portfolio-theme") === "dark") {
  document.body.classList.add("dark");
}
if (localStorage.getItem("portfolio-text-size") === "large") {
  document.body.classList.add("large-text");
}

themeButton.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

textSizeButton.addEventListener("click", function () {
  const isLarge = document.body.classList.toggle("large-text");
  localStorage.setItem("portfolio-text-size", isLarge ? "large" : "normal");
});

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark")
}

const themeBtn = document.getElementById("theme");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

