const items = Array.from(document.querySelectorAll(".item"));
const expandAllBtn = document.getElementById("expandAll");
const collapseAllBtn = document.getElementById("collapseAll");
const toggleModeBtn = document.getElementById("toggleMode");

let singleOpen = true;

function setExpanded(item, expanded) {
  item.setAttribute("aria-expanded", String(expanded));
  const content = item.querySelector(".content");

  if (!content) return;

  if (expanded) {
    // set exact height for smooth animation
    content.style.maxHeight = content.scrollHeight + "px";
  } else {
    content.style.maxHeight = "0px";
  }
}

function collapseOthers(except) {
  items.forEach((it) => {
    if (it !== except) setExpanded(it, false);
  });
}

// Handle click
items.forEach((item) => {
  const btn = item.querySelector(".btn");
  const content = item.querySelector(".content");

  // start collapsed
  setExpanded(item, false);

  btn.addEventListener("click", () => {
    const isOpen = item.getAttribute("aria-expanded") === "true";
    if (singleOpen && !isOpen) collapseOthers(item);
    setExpanded(item, !isOpen);
  });

  // keep height correct on resize
  window.addEventListener("resize", () => {
    if (item.getAttribute("aria-expanded") === "true") {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

// Controls
expandAllBtn.addEventListener("click", () => {
  items.forEach((it) => setExpanded(it, true));
});

collapseAllBtn.addEventListener("click", () => {
  items.forEach((it) => setExpanded(it, false));
});

toggleModeBtn.addEventListener("click", () => {
  singleOpen = !singleOpen;
  toggleModeBtn.setAttribute("aria-pressed", String(singleOpen));
  toggleModeBtn.textContent = `Single-open: ${singleOpen ? "ON" : "OFF"}`;

  // If turning ON, keep only the first open item (if multiple are open)
  if (singleOpen) {
    const openItems = items.filter((it) => it.getAttribute("aria-expanded") === "true");
    if (openItems.length > 1) {
      openItems.slice(1).forEach((it) => setExpanded(it, false));
      setExpanded(openItems[0], true);
    }
  }
});
