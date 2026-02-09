// content.js

function removeShorts() {
  // --- 1. Hide Sidebar Button (Desktop & Mini Guide) ---
  // We select via the 'title' attribute or aria-label to be safe, rather than index.
  const sidebarItems = document.querySelectorAll(
    "ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer"
  );

  sidebarItems.forEach((item) => {
    // Check accessible labels or inner text for "Shorts"
    const entryData = item.querySelector("a");
    const title = entryData ? entryData.title : item.innerText;

    if (title && title.trim() === "Shorts") {
      item.style.display = "none";
    }
  });

  // --- 2. Hide "Rich Shelves" (The Shorts row on Homepage) ---
  // Shorts are usually contained in a ytd-rich-shelf-renderer
  const shelves = document.querySelectorAll("ytd-rich-shelf-renderer");

  shelves.forEach((shelf) => {
    // We check the title inside the shelf to ensure it is actually Shorts
    // (sometimes YouTube uses this component for other things)
    const titleElement = shelf.querySelector("#title");

    if (titleElement && titleElement.innerText.trim() === "Shorts") {
      // We want to hide the parent section (ytd-rich-section-renderer)
      // to avoid leaving a large empty gap.
      const parentSection = shelf.closest("ytd-rich-section-renderer");
      if (parentSection) {
        parentSection.style.display = "none";
      } else {
        shelf.style.display = "none";
      }
    }
  });

  // --- 3. Hide "Reel Shelves" (Shorts in search results/watch page) ---
  const reels = document.querySelectorAll("ytd-reel-shelf-renderer");
  reels.forEach((reel) => {
    reel.style.display = "none";
  });
}

// Create an observer instance linked to the callback function
const observer = new MutationObserver((mutations) => {
  // We run the removal function whenever the DOM changes
  removeShorts();
});

// Start observing the document body for configured mutations
// childList: true means "tell me if elements are added/removed"
// subtree: true means "look deep inside all nested elements"
observer.observe(document.body, {
  childList: true,
  subtree: true,
});

// Run once immediately in case the page is already loaded
removeShorts();
