# Sadik Vali G — DevOps & DevSecOps Portfolio

Interactive, 3D-animated portfolio website for **Sadik Vali G** (Entry-Level DevOps Engineer | CI/CD, DevSecOps & Cloud Automation).

## Features

- **3D Interactive Hero Canvas**: Mouse-reactive 3D constellation network and glowing data-packet background.
- **3D Orbiting DevOps Core**: Animated dual-ring 3D orbit with Jenkins, Docker, Kubernetes, AWS EC2, SonarQube, Trivy, OWASP, Git, Maven, Linux, Wazuh, and Python icons rotating around a central 3D CI/CD cube.
- **Dual Infinite Scrolling Tool Marquees**: Smoothly scrolling strips of DevOps & DevSecOps tool badges with pause-on-hover.
- **Interactive CI/CD & DevSecOps Pipeline Simulator**: Switch between the *Foodie DevSecOps Pipeline* and *Java App CI/CD Pipeline*, click **Run Pipeline**, and watch animated packets pass through security gates with a live simulated terminal console.
- **3D Tilt Project Cards**: Mouse-tracked perspective cards with direct GitHub links.
- **Direct Contact Actions**: One-click **Gmail Web** (with pre-filled interview invite template), **GitHub**, copy-to-clipboard email button, and an editable interview invite composer (no backend required).
- **Zero-Build & Deploy-Ready**: Pure HTML5, CSS3, and ES6 JavaScript — deploy directly to Netlify, Vercel, or GitHub Pages.

## Run Locally

Open `index.html` directly in your browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

### Netlify (Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop this entire `sadik-portfolio` folder.
3. Done! Your site is live with HTTPS.

### GitHub Pages
1. Create a new repo on GitHub (e.g., `portfolio` or `G-Sadik.github.io`).
2. Push these files:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio deploy"
   git branch -M main
   git remote add origin https://github.com/G-Sadik/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub repo → **Settings → Pages → Deploy from branch (`main`, `/root`)**.

### Vercel
1. Run `vercel` or import the GitHub repository in [vercel.com](https://vercel.com).
2. Framework preset: **Other** (no build command required).

## Contact

- **Email:** gosaripallisadikvalli@gmail.com
- **GitHub:** https://github.com/G-Sadik
- **Location:** Bangalore, India
