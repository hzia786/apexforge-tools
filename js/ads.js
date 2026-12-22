// SEOXoom Tools — high-CPM AdSense layout
// Paste your AdSense units into the marked slots after approval.
// Do not place units inside .actions or next to buttons.
(function () {
  function slot(cls, label) {
    const d = document.createElement("div");
    d.className = cls;
    d.setAttribute("data-ad", label);
    d.textContent = "Ad";
    return d;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const isHome = !!document.querySelector(".hero");
    const tool = document.querySelector(".tool-page");

    // Above-the-fold leaderboard (highest viewability / CPM)
    if (isHome) {
      const hero = document.querySelector(".hero");
      if (hero) hero.after(slot("ad-leaderboard", "atf-leaderboard"));
    }

    // Tool pages: leaderboard under the intro, rectangle after the tool (results intent)
    if (tool) {
      const desc = tool.querySelector(".desc");
      if (desc) desc.after(slot("ad-leaderboard", "tool-atf"));
      const ui = tool.querySelector(".tool-ui");
      if (ui) ui.after(slot("ad-rectangle ad-after-result", "after-result"));
      const related = tool.querySelector(".related, .faq");
      if (related) related.before(slot("ad-infeed", "before-related"));
    }

    // Mobile anchor — high mobile CPM, kept below content so it does not cover buttons
    document.body.appendChild(slot("ad-sticky", "mobile-anchor"));
  });
})();
