# Lakshmi Rajikumar — Interactive Developer Portfolio

Creative, interactive editorial portfolio featuring **Lakshmi's real uploaded photos**, an **interactive School → College Journey trail inside About Me**, a **draggable Scrapbook desk**, and a **roaming 3D Mini Lakshmi** companion modeled directly after Lakshmi's likeness.

## Open instantly (no install required!)

Double-click [`preview.html`](preview.html) in your browser to explore the complete interactive website right away (or serve the folder with a local server).

## Run the React + TypeScript + Vite app

```powershell
cd C:\Users\laksh\.gemini\antigravity\scratch\lakshmi-portfolio
npm install
npm run dev
```

## Highlights

- **Custom 3D Mini Lakshmi (`public/mini-lakshmi-*.png`)**: Stylized matte-clay Pixar-inspired miniature character based on Lakshmi's real uploaded photos (terracotta embroidered kurta, dupatta, gold/teal jhumkas, diamond pendant, cream trousers, brown sandals, half-up wavy black hair).
  - **Walks all around the website** along the bottom dashed path (auto-roams or click anywhere on the floor to guide her!).
  - **Turns around 360°** (`Spin` cycles Front Wave → Walk → Back Peek → Turn → Front Wave).
  - **Interactive actions**: `Wave`, `Walk`, `Spin`, `Code` (tiny matte-navy laptop + floating `</>`), `Jump` (spring hop + sparkle burst), and `Roam / Stay` toggle.
  - Leaves subtle fading ink **footsteps** as she walks!
- **Interactive About Me & School Journey Trail**: Winding SVG stepping-stone path (`Early School Days` → `Higher Secondary` → `BCA at Devagiri College` → `MCA at Rajagiri College of Social Sciences, 2026–2028`) with a tiny animated Mini Lakshmi gliding along the road to each selected chapter.
- **Real Photos + Honest Placeholders**: Lakshmi's two uploaded photos appear in the Hero collage, About Journey cards, and draggable Scrapbook desk. Missing details (school names/dates, projects, skills, achievements, links, resume PDF) remain clearly labeled as placeholders in [`src/data/portfolioContent.ts`](src/data/portfolioContent.ts).
