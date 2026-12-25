// Category buttons in the "Explore" section
var buttons = document.querySelectorAll("[data-key]");
var panels = document.querySelectorAll("[data-category]");
var ACTIVE =
  "rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring border-primary bg-primary text-primary-foreground";
var IDLE =
  "rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring border-border bg-card text-muted-foreground hover:border-primary hover:text-primary";

function showCategory(key) {
  var found = Array.prototype.some.call(panels, function (p) {
    return p.dataset.category === key;
  });
  if (!found) key = "ui-design";
  panels.forEach(function (panel) {
    panel.hidden = panel.dataset.category !== key;
  });
  buttons.forEach(function (button) {
    var on = button.dataset.key === key;
    button.className = on ? ACTIVE : IDLE;
    button.setAttribute("aria-pressed", on);
  });
}

function categoryInAddress() {
  return new URLSearchParams(location.search).get("category");
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    showCategory(button.dataset.key);
    history.pushState(null, "", "?category=" + button.dataset.key);
  });
});
window.addEventListener("popstate", function () {
  showCategory(categoryInAddress());
});
showCategory(categoryInAddress());
if (location.hash) {
  var target = document.querySelector(location.hash);
  if (target) target.scrollIntoView();
}

// Resume preview popup
var dialog = document.querySelector("dialog");
document.querySelector('[aria-label="Open resume preview"]').addEventListener("click", function () {
  dialog.showModal();
});
document.querySelectorAll("#resume button").forEach(function (button) {
  if (button.textContent.trim() === "View resume")
    button.addEventListener("click", function () {
      dialog.showModal();
    });
});
dialog.querySelector('[aria-label="Close resume preview"]').addEventListener("click", function () {
  dialog.close();
});
dialog.addEventListener("click", function (event) {
  if (event.target === dialog) dialog.close();
});
