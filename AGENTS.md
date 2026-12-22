# Portfolio-OS

Personal portfolio styled as a retro desktop OS. Static React, Vite and TypeScript app
with no backend.

`specs/` is local only (gitignored). Keep it updated, but don't commit it.

## Specs

- `specs/project-spec.md`: requirements FR1 to FR15, and what is out of scope.
- `specs/architecture.md`: state model, window mechanics, and the reasons behind them.
  Update it in the same change when an assumption in it changes.
- `specs/spikes.md`: the build plan, with a decision log per spike.
- `specs/portfolio-os-mockup.html`: the visual reference.

## Commands

```bash
npm ci
npm run dev            # port 3000
npm run type-check     # tsc -b; plain tsc --noEmit checks nothing here
npm run lint           # oxlint
npm test
npm run build
```

CI runs the last four on every push and pull request, and a failure blocks the deploy.

## Deploys

A push to `main` deploys the live site through GitHub Actions. Never run `vercel deploy`
locally.

## Rules

- Content lives in `src/data/`. Don't hardcode it in components.
- All OS state goes through the reducer in `src/state/osReducer.ts`. Keep it pure: it takes
  the viewport from the action and never reads `window`.
- One window per app. Window z-indexes apply only inside `WindowManager`.
- Only music preferences are saved to `localStorage`, never window layout. Treat what is
  read back as untrusted.
- All motion respects `prefers-reduced-motion`, and every sound respects the site's mute.
- Everything works from the keyboard.
- The mobile breakpoint is in both `src/hooks/useIsMobile.ts` and
  `src/styles/responsive.css`. Change them together.
- No CSS framework, UI library or backend. Music uses the official YouTube player only.
- Don't delete `public/google182455acaf8e075f.html`. It verifies the site with Google.
- The phone number stays off the contact page.

## CV updates

Replace `public/swapnil_mitra_cv.pdf` and nothing else. The projects list,
extra-curriculars and headline are not driven by the CV, so don't flag differences.

## Commits

Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), one logical change each. When
the user asks to ship, commit straight to `main` and push. No PR.
