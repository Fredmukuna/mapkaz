# Mapalo Kazembe — robotics engineer portfolio

A one-page portfolio (MVP) for Mapalo Kazembe. Plain HTML, CSS and JavaScript, with no build step and nothing to install.

The design uses a deep espresso background (`#1A1411`), warm white text (`#FFFBFA`) with a cream `#F8F2EF` services section and a cocoa `#604944` statement band. Every heading is set in condensed Anton capitals; body text, navigation and labels use Archivo. Brass is used only on the machines. Its centrepiece is a live two-link robot arm in the hero: it follows your pointer using inverse kinematics, shows its joint angles in a drawing title block, and grips when you click.

## Run it locally

**Windows:** double-click `start-portfolio.bat`. It serves the folder at http://localhost:8081 and opens your browser. Close the window to stop it.

**Any system with Python:**

```bash
python -m http.server 8081
```

Then open http://localhost:8081.

## Edit the content

All the text lives in **`js/data.js`**: profile, email, links, the "What I build" list and band statement, projects, parts list (skills) and timeline.

> ✅ The projects use Mapalo's own videos (in `media/`). Their descriptions were written from the footage, so ask Mapalo to check them and add years.
>
> ⚠️ The profile, email, links, parts list and timeline in `js/data.js` are still **sample content**. Replace them before sharing the site.

To add a project, put its video (MP4, H.264) and a poster image (JPG) in `media/`, then copy one entry in `PROJECTS` and list them under `clips`. A project can have several clips; the first clip's poster is the card image.

To turn a phone video (.mov) into a web-friendly MP4 with ffmpeg:

```bash
ffmpeg -i input.mov -c copy -movflags +faststart media/name.mp4
ffmpeg -ss 5 -i media/name.mp4 -frames:v 1 -q:v 4 media/name.jpg
```

## Structure

```
index.html            page structure
css/style.css         all styles (colour and type tokens at the top)
fonts/                Anton and Archivo (SIL Open Font License)
js/data.js            content: edit this
js/arm.js             interactive robot arm
js/main.js            rendering, filters, project panel with video, contact form
media/                project videos (MP4) and poster images
start-portfolio.bat   Windows launcher for localhost
start-portfolio.ps1
```

## Features

- Interactive robot arm hero. It follows the pointer, clicking grips, the arrow keys drive it, and it traces an idle path when nobody is using it.
- Project grid of Mapalo's videos. Cards play silently on hover; each project opens a panel with the full video (with sound), a clip switcher, and what it is, how it's built and what the video shows.
- Filter projects by field.
- Skills laid out as a parts list. Experience shown as a timeline.
- Contact form with inline validation. It opens the visitor's email app with the message filled in, plus a copy-email button.
- Responsive down to phones, keyboard accessible, and respects reduced-motion settings.

## Next steps

- Replace the remaining sample content (profile, links, skills, timeline).
- Hook the contact form up to a form service (for example Formspree) so it sends without opening an email app.
- Publish with GitHub Pages: Settings → Pages → deploy from the `main` branch.
