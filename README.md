<p align="center">
  <a href="https://taslimportfolio.vercel.app/"><img src="./docs/portfolio.svg" width="100%" alt="MD Taslim — Software Developer. A mint-and-blue 3D trefoil from my interactive portfolio." /></a>
</p>

<p align="center">
  <strong><a href="https://taslimportfolio.vercel.app/">Explore the portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://taslimportfolio.vercel.app/#work">Selected work</a>
  &nbsp; · &nbsp; <a href="https://taslimportfolio.vercel.app/MD-Taslim-Resume.pdf">Résumé</a>
  &nbsp; · &nbsp; <a href="https://www.linkedin.com/in/md-taslim-developer/">LinkedIn</a>
</p>

## Inside the portfolio

I’m MD Taslim, a software developer building full-stack applications and applied AI tools. This portfolio brings together two of my favorite problems — making complex systems easier to explore and making answers easier to verify.

**Change the geometry.** On the [live site](https://taslimportfolio.vercel.app/), click `drawKnot(2, 3)` to switch between a trefoil, a cinquefoil and a sevenfold knot. Move your pointer across the sketch to tilt it. The [Canvas renderer](./src/app/sketch.tsx) projects 3D points onto a 2D surface, pauses offscreen and respects reduced motion.

**Ask about the work.** Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open **Talk to My AI**. Try “Compare AgriFarm and Enterprise AI Assistant” or “Where do you use Python?” The guide ranks matches against a [Python-built index](./scripts/index_guide.py) and follows the most recent project. It retrieves curated answers locally. Questions stay in the browser.

## Selected work

| Project | What I built | Explore |
| --- | --- | --- |
| **Enterprise AI Assistant** | Document search with citations, workspace permissions and human approval for actions. | [Demo](https://enterprise-ai-assistant-zeta.vercel.app/) · [Code](https://github.com/taslimzafar/Enterprise-Ai-Assistant) |
| **AgriFarm** | Crop disease detection from leaf photos with TensorFlow.js in the browser and optional Flask inference. | [Demo](https://crop-disease-detection-woad.vercel.app/) · [Code](https://github.com/taslimzafar/AgriFarm-CropDiseas-Detection) |
| **RecipeFinder** | A React recipe search with filters and dedicated detail views powered by the Forkify API. | [Demo](https://newrecipi.netlify.app/) · [Code](https://github.com/taslimzafar/RecipeFinder) |
| **Sushi Restaurant** | A responsive restaurant site with animated menu reveals and mobile layouts. | [Demo](https://sushirestraunt.netlify.app/) · [Code](https://github.com/taslimzafar/Sushi-Restaurant) |

## Run locally

Use **Node.js 22.14+** and **npm**. The search index is checked in, so running the site requires no Python installation, API keys or model downloads.

```sh
git clone https://github.com/taslimzafar/Taslimportfolio.git
cd Taslimportfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before starting the production preview on the same port.

```sh
npm test
npm run lint
npm run build
npm start
```

Next.js exports the site to `out/`. Serve that directory at the root of any static host, or use the Next.js preset on Vercel. Set `SITE_URL` to the full HTTPS origin before building for another domain. It controls canonical and sitemap URLs only.

<details>
<summary><strong>Editing projects, guide answers and site assets</strong></summary>

- Edit [project records](./src/lib/portfolio.ts) to update the case studies, technologies and links.
- Edit [guide facts and answer rules](./src/lib/guide.ts) or [topic aliases](./scripts/index_guide.py). After changing project records or aliases, use Python 3.9+ and Node.js 22.14+ to rebuild the index.

```sh
npm run index
python scripts/index_guide.py --check
npm test
```

Commit the generated [search index](./src/lib/search-index.ts) with your changes. The browser uses inverse document frequency to give more weight to distinctive terms.

- Replace [the résumé](./public/MD-Taslim-Resume.pdf) in place to update both viewing and downloading.
- Refresh the [contribution snapshot](./src/lib/activity.json) with the last 182 `[date, count]` pairs from the [contribution data](https://github-contributions-api.jogruber.de/v4/taslimzafar?y=last). The GitHub profile shows current activity.
- Images, fonts, scripts and styles are served with the site. Full-size originals and retired UI components remain in Git history.

</details>

<p align="center">
  <a href="mailto:mdtaslimtk786@gmail.com">Email me</a> &nbsp; · &nbsp; <a href="https://github.com/taslimzafar">GitHub</a> &nbsp; · &nbsp; <a href="https://taslimportfolio.vercel.app/">Live portfolio ↗</a>
</p>
