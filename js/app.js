// SEOXoom Tools — Shared App Logic
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("global-search");
  const resultsBox = document.getElementById("search-results");

  if (searchInput && resultsBox) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim();
      if (q.length < 2) {
        resultsBox.style.display = "none";
        return;
      }
      const matches = searchTools(q);
      if (!matches.length) {
        resultsBox.innerHTML = '<div style="padding:1rem;color:#64748b">No tools found</div>';
      } else {
        resultsBox.innerHTML = matches.map(t =>
          `<a href="/tools/${t.slug}.html">${t.name} <small style="color:#64748b">· ${t.category}</small></a>`
        ).join("");
      }
      resultsBox.style.display = "block";
    });

    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !resultsBox.contains(e.target)) {
        resultsBox.style.display = "none";
      }
    });
  }

  // Render popular tools if container exists
  const popular = document.getElementById("popular-tools");
  if (popular) {
    const featured = [
      "keyword-density-checker",
      "website-seo-score-checker",
      "meta-tags-analyzer",
      "xml-sitemap-generator",
      "meta-tag-generator",
      "json-viewer",
      "image-compressor",
      "robots-txt-generator",
      "age-calculator",
      "text-to-binary",
      "citation-generator"
    ];
    popular.innerHTML = featured.map(slug => {
      const t = getTool(slug);
      if (!t) return "";
      return `
        <a href="/tools/${t.slug}.html" class="card" style="text-decoration:none;color:inherit">
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
          <span class="tag">${t.status}</span>
        </a>`;
    }).join("");
  }

  // Render categories into the grid (not the section)
  const cats = document.getElementById("category-grid");
  if (cats) {
    cats.innerHTML = CATEGORIES.map(c => `
      <a href="/tools/category-${c.slug}.html" class="card" style="text-decoration:none;color:inherit;display:block">
        <h3>${c.name}</h3>
        <p>${c.count} tools</p>
      </a>`).join("");
  }
});
