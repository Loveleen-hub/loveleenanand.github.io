# Loveleen Anand — Portfolio

Static HTML/CSS/JS portfolio organised with an **MVVM** (Model – View – ViewModel) structure.
No build step: open `index.html` directly in a browser, or serve the folder with any static host.

## Structure

```
index.html                         Home page view shell (Work / About / Resume)
case-studies/                      One HTML view per case study
  pwm-app-revamp.html
  client-360-panel.html
  unlisted-securities-trading-panel.html
  mo-research-assistant.html
  ie-client-portal.html
  riise-initiatives-2026.html
assets/
  css/theme/theme.css              Shared design system: tokens, type, motion, core sections
  css/theme/components.css         Shared building blocks: galleries, phones, tiles, bars, lightbox…
  css/pages/home.css               Home page only
  images/case-studies/<slug>/      Screens & visuals per case study
  videos/case-studies/<slug>/      Screen recordings (RIISE)
  docs/loveleen-anand-resume-2026.pdf
src/
  core/                            namespace, observable (data binding),
                                   page-effects.js — reveals, marquee, progress bar, strips, lightbox
  models/                          DATA — edit content here
    profile.model.js               Name, contact, hero lines, marquee, leadership, about, resume
    case-studies.model.js          Case-study cards (order, title, summary, tag, image, metric, url)
  viewmodels/                      STATE & COMMANDS — no DOM access
    home.viewmodel.js              Active page (#work / #about / #resume), navigate(), downloadResume()
    case-studies/<slug>.viewmodel.js     Per-page config (marquee words) → App.pageEffects.init()
  views/                           DOM — rendering & binding
    home.templates.js              Pure data → HTML templates
    home.view.js                   Renders templates, binds events to the ViewModel, reacts to state
  services/resume-pdf.service.js   Resume → PDF export (html2canvas + jsPDF)
  app.js                           Bootstrap: Models → ViewModel → View
```

## Common edits

| To change…                         | Edit                                   |
|------------------------------------|----------------------------------------|
| Resume, contact details, about text| `src/models/profile.model.js`          |
| Case-study cards on the home page  | `src/models/case-studies.model.js`     |
| Show / hide / reorder a card       | `featured` / array order in that model |
| Look of every page                 | `assets/css/theme/theme.css`           |
| Home page layout                   | `assets/css/pages/home.css`            |
| A case study's content             | `case-studies/<slug>.html`             |

## Naming

kebab-case for every file and folder; `<name>.model.js`, `<name>.viewmodel.js`, `<name>.view.js`.
Scripts are plain (non-module) on purpose so the site also works when opened from disk (`file://`).

## Building a new case study

Copy any page in `case-studies/`, keep the `<head>`, nav and scripts, and compose the body from the
theme's sections: `.hero` → marquee → `.sec` / `.init` / `.lead` / `.imp` / `.wall` → `.foot`.
Add `class="rv"` to anything that should animate in. Then add the page to `case-studies.model.js`.

`_to_delete/` holds superseded files (old per-page CSS etc.). Safe to delete.
# loveleenanand.github.io
