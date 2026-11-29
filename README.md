# Mohamed Ilzam — Portfolio

Extract the ZIP and open `index.html` in a modern browser. The portfolio uses
plain HTML, CSS, and JavaScript. No build step, API keys, or dependencies are
required. For hosting, use this directory as the root of any static site.

## Add your demos

| File | Placement | Suggested export |
| --- | --- | --- |
| `media/demos/caltrack-mobile.mp4` | CalTrack mobile frame | Portrait, 9:16 |
| `media/demos/override-gameplay.mp4` | OVERRIDE gameplay player | Landscape, 16:9 |

Use the exact filenames and export as MP4 with H.264 video and AAC audio.
Refresh the page after copying the files. The players appear when their video
metadata loads. The preview graphics remain available when the videos are
absent or unreadable. If you host the portfolio, upload the videos along with
the site. For spoken dialogue or narration, add a WebVTT captions track to the
corresponding video element.

`index.html` contains the content and links, `style.css` contains design and
motion, and `main.js` contains interactions. The downloadable résumé is
`media/resume.pdf`. The phone number was removed for public use.

## AI portfolio guide

The branch prototype answers Custodian questions using curated public project
notes. It sends the current question and recent topic to the `/api/ask`
Vercel Function. The function retrieves up to three passages and asks Gemini
for a short first-person answer and passage IDs. The server matches the IDs to
public source links.

- Add `GEMINI_API_KEY` to this Vercel project's Preview environment, scoped
  to `feat/ai` if available, and redeploy the branch preview. The optional `GEMINI_MODEL` variable overrides
  the default Gemini 3.1 Flash-Lite model.
- Edit `portfolio-guide/custodian.md` to update the public cases. Keep each
  second-level heading followed by an HTTPS source and its passage.
- Run `node scripts/index-portfolio.mjs` to rebuild the keyword index. To
  enable semantic ranking, run `node --env-file=.env.local
  scripts/index-portfolio.mjs --semantic` with a local Gemini key, then
  commit the resulting index. Keep `.env.local` local.

The preview has a per-instance request cap. A public rollout should use a
shared quota limit. The chat keeps the active topic in the page session.
