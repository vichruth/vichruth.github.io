# Vichruth M — Portfolio

Personal portfolio site styled in **Neo-Chola Minimalism** — featuring Maalai Deepam (dark granite & bronze) and Olai Chuvadi (light palm-leaf) themes, Srivimana parallax, a scroll-driven Darasuram stone wheel, filterable project gallery with Cheppedu detail modals and code snippets, and a Web Audio brass temple bell (`Mani`).

**Live:** [vichruth.github.io](https://vichruth.github.io)

## Stack

- **React 19** + **TypeScript** (`strict: true`)
- **Vite 6**
- **Pure CSS design tokens** (`src/index.css`) — zero runtime animation libraries
- **lucide-react** for minimal UI icons

## Local development

```bash
npm install
npm run dev      # dev server on http://localhost:3000
npm run lint     # strict tsc --noEmit check
npm run build    # production build to dist/
npm run preview  # preview dist/
```

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) runs `npm ci`, `npm run lint`, and `npm run build`, then deploys `dist/` to GitHub Pages on every push to `main`.

## Structure

```
public/
  og-image.png   # 1200×630 social preview card
  resume.pdf     # downloadable résumé
src/
  data.ts        # single source of truth (profile, projects, experience, skills, publications, honors)
  types.ts       # shared strict TypeScript interfaces
  index.css      # Neo-Chola tokens, themes, plinths, responsive layout
  utils/sound.ts # muted-by-default Web Audio Mani bell
  components/    # modular section & UI components
```
