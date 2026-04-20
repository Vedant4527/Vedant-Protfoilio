# Vedant Patel Portfolio

Personal portfolio built with React, TypeScript, Vite, GSAP, and the original 3D character scene. This copy has been adapted from a developer portfolio into a founder, finance, and venture-building profile.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Main files to update

If you want to keep customizing this project later, these are the files that matter:

- `src/data/personalInfo.js`: name, title, contact info, social links, resume path, SEO text.
- `src/data/experience.js`: education, certifications, experience timeline.
- `src/data/projects.js`: work carousel content and project summaries.
- `src/data/capabilities.js`: "What I Do" section.
- `index.html`: browser title and meta description.
- `public/resume.pdf`: downloadable resume.
- `public/images/*`: project thumbnails and social share images.

## Project structure

```text
src/
  components/    UI sections
  data/          profile content
public/
  images/        thumbnails and social assets
  models/        3D character assets
```

## What was changed in this copy

- Replaced the remaining hardcoded Akash links and labels in the navbar, contact area, and resume button.
- Moved the visible identity and profile links to `src/data/personalInfo.js`.
- Reworked the old developer "Tech Stack" section into a business and operations toolkit section.
- Added fallback handling for missing project thumbnails.
- Cleaned the copied README so it now matches this project.

## Remaining manual updates

- Replace `public/resume.pdf` with your final resume file.
- Add real project images instead of the placeholder thumbnail.
- Add `public/images/og-image.jpg` and `public/images/twitter-card.jpg` if you want proper social previews.
- Review the wording in `src/data/*.js` before deployment.

## Credits

This project is based on the original 3D portfolio concept by Akash Malhotra and has been adapted for a different profile and use case.
