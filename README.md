# Saurabh Jain — Developer Portfolio

A responsive personal developer portfolio built with semantic HTML5, modern CSS3, and vanilla JavaScript.

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile-placeholder.svg     (fallback until profile.jpg is added)
    ├── profile.jpg                 (add your portrait photo here)
    ├── resume.pdf                  (add your resume PDF here)
    └── project-images/
        ├── sentinelstream.svg
        ├── classroom-cv.svg
        ├── pixel-truth.svg
        ├── novashell.svg
        ├── ayutrace.svg
        └── quick-quest.svg
```

## Asset & Link Setup

1. **Profile Image:** Place your portrait photo at `portfolio/assets/profile.jpg`. Until added, the site automatically renders `assets/profile-placeholder.svg`.
2. **Resume PDF:** Place your resume at `portfolio/assets/resume.pdf` to enable the **Download Resume** button.
3. **GitHub Profile URL:** Open `portfolio/script.js` and update `PORTFOLIO_CONFIG.githubUrl` with your GitHub profile URL.
4. **Project Links & Screenshots:** Update the `href` attributes on project GitHub/Live Demo links in `portfolio/index.html` (and optionally replace the SVG previews in `assets/project-images/` with real screenshots).

## Running Locally with VS Code & Live Server

1. Open the `portfolio/` folder in **VS Code** (`File` -> `Open Folder...` -> select `portfolio`).
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) if not already installed.
3. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click `index.html` -> **Open with Live Server**).
