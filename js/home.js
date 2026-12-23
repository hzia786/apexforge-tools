document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("home-cats");
  if (!root || typeof TOOLS === "undefined") return;

  const order = ["Text","Image","Keyword","Website","Meta","PDF","Design","Domain","Tracking","Backlink","Calculator","Development","Other"];
  const leads = {
    Text: "Writing helpers for drafts, case changes, citations, and quick text cleanup.",
    Image: "Compress, convert, and prepare images in the browser.",
    Keyword: "Check density and build keyword ideas from a seed phrase.",
    Website: "Sitemaps, robots.txt, meta tags, and page checks.",
    Meta: "Read and write the tags that sit in the head of a page.",
    PDF: "Merge, split, rotate, and convert PDF files.",
    Design: "Simple logos, cards, and graphics from text you type.",
    Domain: "Public lookups for a domain. Live scores are not invented.",
    Tracking: "Status, index, and browser checks.",
    Backlink: "Educational link-building notes. No fabricated backlink lists.",
    Calculator: "Age and hours, calculated on the page.",
    Development: "JSON formatting and other small developer utilities.",
    Other: "Converters and sample-data helpers."
  };
  const icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`;

  order.forEach(cat => {
    const items = TOOLS.filter(t => t.category === cat);
    if (!items.length) return;
    const block = document.createElement("section");
    block.className = "cat-block";
    block.innerHTML = `<h2>${cat} Tools</h2><p class="lead">${leads[cat] || ""}</p><div class="icon-grid"></div>`;
    const grid = block.querySelector(".icon-grid");
    items.forEach(t => {
      const a = document.createElement("a");
      a.className = "icon-item";
      a.href = "/tools/" + t.slug + ".html";
      a.innerHTML = `<div class="icon-box">${icon}</div><span>${t.name}</span>`;
      grid.appendChild(a);
    });
    root.appendChild(block);
  });

  const side = document.getElementById("side-search");
  if (side) {
    side.addEventListener("keydown", (e) => {
      if (e.key === "Enter") location.href = "/tools/all.html";
    });
  }
});
