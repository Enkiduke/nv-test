# Nevada Driver Trainer

An interactive study site for the **Nevada DMV knowledge (written) test**, plus a second track that teaches **real-world driving skills**. It's a plain static website: no build step, no accounts, no internet needed after download. Progress is saved in your browser.

## Run it

- **Windows:** double-click `start-local.bat` (uses Python if installed, otherwise opens the file directly).
- **macOS / Linux:** `./start-local.sh`
- Or just open `site/index.html` in a browser.

## What's inside

| Area | What it does |
| --- | --- |
| **Nevada Written Test track** (18 lessons) | Licensing, seat belts, signs, signals, markings, right-of-way, speed, turns, passing, roundabouts/schools/railroads, freeways, parking, night & weather, emergencies, sharing the road, DUI, insurance & points, phones & car tech. Every lesson has interactive widgets, quick checks and a quiz (80% to complete). |
| **Driving Skills track** (11 lessons) | Know your car, smooth control, seeing ahead, a hazard-perception lab, space management, parking & turnabouts, skids, distraction & fatigue, Nevada desert/mountain driving, car care, and road-test prep. |
| **Practice** | Topic practice, mixed practice, review of missed questions, sign drill, sign gallery, numbers flashcards, right-of-way trainer, hazard scenes, stopping-distance lab. |
| **Practice tests** | 25-question Nevada-style test (80% to pass), 20-question sign test, and a 50-question marathon. Timer, flagging, study mode, and a full review with topic breakdown. |
| **Progress** | Readiness score, topic mastery, test history, backup/restore of progress. |

All graphics (about 60 road signs, intersections, cars, scenes) are original SVG drawn in code.

## Publish to GitHub Pages

The live site is served from the `gh-pages` branch, which holds the contents of `site/` at its root. After committing changes on `main`, run:

```sh
sh deploy/publish-pages.sh
```

In the repository's **Settings → Pages**, set the source to **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`.

## Sources

Facts follow the official **Nevada Driver Handbook (DMV 700, March 2024)**, available at [dmv.nv.gov](https://dmv.nv.gov). Source PDFs live in a local `resources/` folder that is not committed to this repository. Other resources were used only as background for topics; no text or images were copied. Laws change: always check [dmv.nv.gov](https://dmv.nv.gov) for current rules and fees.

## Project layout

```
site/
  index.html            entry page, script order
  css/app.css           all styles (light + dark)
  js/core.js            DT namespace, lesson/bank/widget registries
  js/signs.js           road-sign SVG library (DT.signs)
  js/art.js             cars, intersections, roads (DT.art)
  js/widgets*.js        interactive widgets used in lessons
  js/questions.js       question renderer
  js/views.js, practice.js, tests.js, app.js   pages and router
  content/curriculum.js tracks and lesson order
  content/nv/*.js       Nevada test lessons
  content/skills/*.js   driving-skills lessons
  content/bank.js       extra test questions
  content/numbers.js    numbers flashcards
  dev/                  developer QA pages (sign gallery, all widgets)
```

## Adding content

- **Lessons:** one file per lesson in `site/content/nv/` or `site/content/skills/`, registered with `DT.lesson({...})`, listed in `content/curriculum.js`, and loaded by a `<script>` tag in `index.html`. Section HTML can embed `{{widget:name}}`, `{{check:N}}`, `{{sign:id}}` and `{{signs:id,id}}`.
- **Questions:** `{ q, c: [choices], a: 0, why }` with the correct answer first; choices are shuffled on screen. Append new questions instead of inserting them, since saved progress is keyed by position. Extra test questions go in `content/bank.js` with a unique `id` and a `topic`.
