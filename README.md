# Dharshinie P — Personal Portfolio

A modern, dark-themed, responsive personal portfolio built with **React (Vite)**, **CSS Modules**, **Framer Motion**, **React Icons**, and **EmailJS**.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Plain CSS + CSS Modules (glassmorphism cards, purple-to-blue gradients, dark navy theme)
- **Animations:** `framer-motion`
- **Icons:** `react-icons`
- **Contact Form:** `@emailjs/browser`

## Project Structure

```text
├── public/
│   └── resume.pdf               # Replace with your actual resume PDF
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hackathons.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionTitle.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── content.js           # Single data file for all portfolio content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started (Run Locally)

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview the production build locally:**

   ```bash
   npm run preview
   ```

## Editing Portfolio Content

All portfolio copy, links, skills, projects, hackathons, certifications, experience, and education live in **`src/data/content.js`**.

To customize your portfolio:

1. Open `src/data/content.js` and replace any placeholder entries (for example: GitHub URL, email address, project description/tech stack, hackathon `TODO: add details` items, internship responsibilities/learnings, and additional certifications).
2. Replace `public/resume.pdf` with your actual resume PDF file (keep the filename `resume.pdf` so the **Download Resume** button works immediately).

## Contact Form Setup (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/) so emails can be sent directly from the frontend without a custom backend.

1. Create a free account on [EmailJS](https://www.emailjs.com/).
2. Add an **Email Service** (e.g., Gmail) and copy your **Service ID**.
3. Create an **Email Template** that uses the following template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   Copy your **Template ID**.
4. Go to **Account → General** in EmailJS and copy your **Public Key**.
5. Create a `.env` file in the project root by copying `.env.example`:

   ```bash
   cp .env.example .env
   ```

6. Fill in your credentials in `.env`:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

7. Restart `npm run dev` (or rebuild) so Vite picks up the environment variables.

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Framework preset: **Vite** (build command `npm run build`, output directory `dist`).
4. Add your `VITE_EMAILJS_*` variables under **Project Settings → Environment Variables**.
5. Click **Deploy**.

### Netlify

1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com/).
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Add your `VITE_EMAILJS_*` variables under **Site configuration → Environment variables**.
5. Deploy the site.
