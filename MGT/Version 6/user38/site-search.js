const SITE_PAGES = [
  {
    title: "Home",
    url: "index.html",
    description: "Main guide overview and quick links.",
    keywords: "home start welcome guide overview"
  },
  {
    title: "Flowers & Vases",
    url: "Flowers & Vases.html",
    description: "Interactive 526 flower checklist, vases, and progress tracker.",
    keywords: "flowers vases checklist tracker white lily carnation rose tulip hydrangea peony lotus"
  },
  {
    title: "Leveling and Quests",
    url: "leveling and quest.html",
    description: "Tips for leveling up faster and completing daily or story quests.",
    keywords: "leveling quests xp experience tasks missions rewards"
  },
  {
    title: "Fairies and Events",
    url: "Fairies and events.html",
    description: "Fairy companions, abilities, and limited-time seasonal events.",
    keywords: "fairies events festival limited seasonal companions"
  },
  {
    title: "Guilds",
    url: "Guilds.html",
    description: "How guilds work, guild perks, and cooperative activities.",
    keywords: "guilds clan team members perks shop"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Site-Wide Search Recommendations ---
  const navForm = document.getElementById("navbar-search-form");
  const navInput = document.getElementById("navbar-search-input");

  if (navForm && navInput) {
    navForm.style.position = "relative";

    const dropdown = document.createElement("div");
    dropdown.className = "list-group shadow";
    dropdown.style.cssText = `
      position: absolute;
      top: 100%;
      right: 0;
      width: 300px;
      max-width: 90vw;
      background: #ffffff;
      border: 1px solid #c5d4f7;
      border-radius: 6px;
      z-index: 1070;
      margin-top: 6px;
      display: none;
    `;
    navForm.appendChild(dropdown);

    function renderResults(query) {
      const cleanQuery = query.trim().toLowerCase();
      dropdown.innerHTML = "";

      if (!cleanQuery) {
        dropdown.style.display = "none";
        return;
      }

      // Automatically include rawFlowerNames if flowers.js is also loaded on the page
      const extraFlowers = typeof rawFlowerNames !== "undefined" ? rawFlowerNames : "";

      const matches = SITE_PAGES.filter((page) => {
        const flowerBonus = page.url === "Flowers & Vases.html" ? extraFlowers : "";
        const searchableText = `${page.title} ${page.description} ${page.keywords} ${flowerBonus}`.toLowerCase();
        return searchableText.includes(cleanQuery);
      });

      if (matches.length === 0) {
        dropdown.innerHTML = `<div style="padding: 10px 12px; color: #666; font-size: 0.9rem;">No matching pages found</div>`;
      } else {
        matches.forEach((page) => {
          const item = document.createElement("a");
          item.href = page.url;
          item.className = "list-group-item list-group-item-action";
          item.style.cssText = "display: block; padding: 10px 12px; text-decoration: none; border-bottom: 1px solid #eee;";
          item.innerHTML = `
            <div style="font-weight: 700; color: #4a2a3f;">${page.title}</div>
            <div style="font-size: 0.85rem; color: #555;">${page.description}</div>
          `;
          dropdown.appendChild(item);
        });
      }

      dropdown.style.display = "block";
    }

    navInput.addEventListener("input", () => renderResults(navInput.value));

    // Stop pressing Enter from adding "?" to the URL; open top match instead
    navForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderResults(navInput.value);
      const firstResult = dropdown.querySelector("a");
      if (firstResult) {
        window.location.href = firstResult.href;
      }
    });

    document.addEventListener("click", (event) => {
      if (!navForm.contains(event.target)) {
        dropdown.style.display = "none";
      }
    });
  }

  

  const toggler = document.querySelector(".navbar-toggler");
  const navCollapse = document.getElementById("navbarSupportedContent");

  if (toggler && navCollapse) {
    toggler.addEventListener("click", () => {
      navCollapse.classList.toggle("show");
    });
  }
});