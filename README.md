# Power Platform Developer Portfolio

A responsive, dark premium portfolio built with React, Vite, Three.js, React Three Fiber and Framer Motion.

## 1. Requirements

- Node.js 20 or later (Node 22 LTS recommended)
- npm
- Git

## 2. Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Personalize before publishing

Edit `src/data/profile.js`:

- Replace `Your Name`.
- Add your professional email.
- Add your actual LinkedIn and GitHub profile URLs.
- Review the location and experience statements.
- Review every project description and only retain claims you can discuss in an interview.

### Add your resume PDF

1. Export your latest resume as a PDF.
2. Name it exactly `resume.pdf`.
3. Copy it into the `public/` folder.
4. The Download Resume button will then download `/resume.pdf`.

Do not commit a resume containing private information such as full home address, identity numbers, date of birth or references' personal contact details.

### Add a profile photo (optional)

The current design uses a 3D hero visual instead of a headshot. You can add a photo later if desired.

## 4. Production build and test

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## 5. Publish to GitHub

Create a new empty GitHub repository, for example `power-platform-portfolio`.

From this project folder:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/power-platform-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## 6. Deploy with Vercel (recommended)

1. Sign in at https://vercel.com/ using GitHub.
2. Choose **Add New → Project**.
3. Import your `power-platform-portfolio` repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Click **Deploy**.

Vercel will provide a public HTTPS URL. Add that link to your LinkedIn profile and job applications.

## 7. Deployment with Render Static Site (alternative)

1. In Render, select **New → Static Site** and connect the GitHub repository.
2. Build command: `npm install && npm run build`.
3. Publish directory: `dist`.
4. Deploy.

## 8. Before sharing with recruiters

- Test on desktop and mobile.
- Check that the resume download works.
- Test LinkedIn, GitHub and email links.
- Remove any confidential project or employer information.
- Use only truthful experience, skills and project outcomes.
- Run `npm run build` and resolve any errors.

## Notes

- This is a static portfolio; it does not require a backend or database.
- The 3D scene is decorative and does not claim to show live platform data.
- Project summaries are editable examples based on the project descriptions supplied. Confirm wording and outcomes before publishing.
- The `public/resume.pdf` file is intentionally not included; add your own reviewed resume.
