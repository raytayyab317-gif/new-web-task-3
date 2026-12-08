# Learnly — Student Learning Platform

A polished, responsive five-page learning platform concept created as a Web Technology university project. Explore course highlights, learn about the team, contact the team, and try the frontend-only sign-in and registration flows.

## Pages

- **Home** (`/`) — Hero, course cards, platform highlights, learner testimonials, accordion FAQ, stats, and a demo newsletter form.
- **About** (`/about`) — Story, mission and vision, goals, team profiles, impact stats, and a signup call to action.
- **Contact** (`/contact`) — Contact details, validated message form, and Formspree setup guidance.
- **Sign in** (`/login`) — Email/password form, password visibility toggle, remember-me checkbox, and demo-only notice.
- **Sign up** (`/register`) — Name/email/password fields, password visibility toggle, confirmation validation, and demo-only notice.

All pages share responsive navigation and a footer. The browser tab title and favicon update when you navigate between pages.

## Technologies

- React 19 and Vite
- Tailwind CSS 4 with the official Vite plugin
- React Router DOM
- Lucide React icons
- HTML5 form validation and JavaScript client-side validation

Course photography is loaded from Unsplash. An internet connection is required to load those images.

## Run locally

Install Node.js (LTS recommended), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To check the production build and lint:

```bash
npm run build
npm run lint
npm run preview
```

## Contact form setup (Formspree)

The contact form performs browser validation, but it does **not** send messages until you configure Formspree:

1. Create a form in your own Formspree account and copy its endpoint.
2. In `src/views/contact/ContactForm.jsx`, replace `https://formspree.io/f/YOUR_FORM_ID` in `FORMSPREE_ENDPOINT` with the endpoint Formspree gives you.
3. Run the site and submit a test message. A success notice appears only after Formspree confirms the submission.

Until you add your own endpoint, the form clearly reports that it validated the message but did not send it.

## Authentication

Sign in and sign up are UI demonstrations only. No account is created, and credentials are not transmitted or stored. Real authentication requires a secure backend or a trusted authentication provider (for example, Firebase Auth, Supabase Auth, or an API you control). Do not collect real passwords with this demo.

## Publish to GitHub

Create an **empty repository under the GitHub account and repository name you intend to use**. Check the destination carefully before publishing; do not share credentials with anyone. Then, from the project folder:

```bash
git init
git add .
git commit -m "Build Learnly student learning platform"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example remote with the exact repository URL you created. If Git asks you to authenticate, complete that step yourself in your browser or credential manager. Never put access tokens in the source files or commit history.

## Free deployment with Netlify

Netlify works with this Vite project without extra configuration:

1. Push the project to the intended GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**, then authorize and select the repository yourself.
3. Set the build command to `npm run build` and the publish directory to `dist`.
4. Deploy. Netlify will provide a public URL; test all five routes using that URL.

The site uses `BrowserRouter`; if a host does not automatically serve `index.html` for nested paths, configure its single-page-app rewrite to send requests to `/index.html`.

## University submission checklist

Fill in your own published links after you choose and verify the correct destination:

- Live website: `________________________________`
- GitHub repository: `________________________________`
- Capture an expanded VS Code Explorer showing `src/components`, `src/layouts`, `src/pages`, and `src/views`.
- Capture the Home hero, About hero, Contact hero, Sign In page, and Sign Up page in a desktop browser.
- Add the links and five screenshots to your university's requested PDF format.

Screenshots are not included yet because the project has not been published and the final destination links are yours to choose. Capture the finished site after local startup or deployment.
