# Mapalo Kazembe — robotics engineer portfolio

A one-page portfolio (MVP) for Mapalo Kazembe. Plain HTML, CSS and JavaScript, with no build step and nothing to install.

The design uses a deep espresso background (`#1A1411`), warm white text (`#FFFBFA`) and a large high-contrast serif (Gloock, with Newsreader for body text), with brass used only on the machines. A cream `#F8F2EF` services section and a cocoa `#604944` statement band use the condensed Anton face. Its centrepiece is a live two-link robot arm in the hero: it follows your pointer using inverse kinematics, shows its joint angles in a drawing title block, and grips when you click.

## Run it locally

**Windows:** double-click `start-portfolio.bat`. It serves the folder at http://localhost:8081 and opens your browser. Close the window to stop it.

**Any system with Python:**

```bash
python -m http.server 8081
```

Then open http://localhost:8081.

## Edit the content

All the text lives in **`js/data.js`**: profile, email, links, the "What I build" list and band statement, projects, parts list (skills) and timeline.

> ⚠️ The projects, dates, employers, email and links in `js/data.js` are **sample content**. Replace them with Mapalo's real details before sharing the site.

To add a project, copy one entry in `PROJECTS`. Set `art` to one of the drawings in `ART` (`rover`, `arm`, `humanoid`, `iot`, `drone`, `kit`), or add your own SVG drawing to `ART`.

## Structure

```
index.html            page structure
css/style.css         all styles (colour and type tokens at the top)
fonts/                Gloock, Newsreader and Anton (SIL Open Font License)
js/data.js            content: edit this
js/arm.js             interactive robot arm
js/main.js            rendering, filters, case-study drawer, contact form
start-portfolio.bat   Windows launcher for localhost
start-portfolio.ps1
```

## Features

- Interactive robot arm hero. It follows the pointer, clicking grips, the arrow keys drive it, and it traces an idle path when nobody is using it.
- Project grid. Each project opens a case-study drawer (problem, build, result) with previous and next buttons.
- Filter projects by field.
- Skills laid out as a parts list. Experience shown as a timeline.
- Contact form with inline validation. It opens the visitor's email app with the message filled in, plus a copy-email button.
- Responsive down to phones, keyboard accessible, and respects reduced-motion settings.

## Next steps

- Replace the sample content with real projects, photos and videos.
- Hook the contact form up to a form service (for example Formspree) so it sends without opening an email app.
- Publish with GitHub Pages: Settings → Pages → deploy from the `main` branch.
