# AdSense placement (optimized for CPM)

High-CPM positions used on this site:

1. **Above-the-fold leaderboard** (`.ad-leaderboard`, `data-ad="atf-leaderboard"`)
   Homepage, right under the hero. Highest viewability.

2. **Tool intro leaderboard** (`data-ad="tool-atf"`)
   Under the tool description, before the form. Seen on every tool visit.

3. **After-result rectangle** (`.ad-rectangle`, `data-ad="after-result"`)
   300x250 / 336x280 style unit after the tool box. Users pause here to read results — strong engagement and CPM.

4. **In-feed before related/FAQ** (`data-ad="before-related"`)
   Extra impression without sitting on buttons.

5. **Mobile anchor** (`.ad-sticky`, `data-ad="mobile-anchor"`)
   Fixed bottom on phones only. High mobile CPM. Content has bottom padding so buttons stay usable.

## How to connect AdSense
1. Get approved, then in each slot replace the placeholder with your `<ins class="adsbygoogle">` unit.
2. Add the AdSense script once in `index.html` `<head>`:
   `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX" crossorigin="anonymous"></script>`
3. Prefer **responsive** units. Leaderboard: 728x90 / responsive. Rectangle: 336x280 or 300x250.
4. Do not put ads inside `.actions` or next to the Process / Download buttons.
5. Enable Auto ads only if manual units are not enough; anchor + vignette can raise CPM but watch for overlap.

## Policy
- No ads over buttons or inputs.
- No encouragement to click.
- Slots are separated from interactive controls.
