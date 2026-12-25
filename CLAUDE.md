# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

NeuralGrad (neuralgrad.com) teaches AI from the ground up through interactive lessons. `README.md` holds the product vision, curriculum, decisions and open questions: read it before planning a new lesson.

## Commands

```bash
npm run dev          # http://localhost:3000
npm run typecheck
npm run build        # static export to out/

# Publish. Build first: wrangler uploads whatever is already in out/.
npx wrangler deploy                          # neuralgrad.com
npx wrangler deploy --dry-run                # check without publishing
npx wrangler deploy -c www/wrangler.jsonc    # the www redirect, a separate Worker
```

There is no linter or test suite in the repo, so check changes with `typecheck`, `build` and a browser, in both themes and at phone and desktop widths. Pushing to GitHub does not update the live site.

## Architecture

**Static only.** Next.js App Router with `output: "export"`, served as Cloudflare static assets. There is no server at runtime, so route handlers, middleware, server actions and Next.js redirects are unavailable. Response headers live in `public/_headers`.

**Two kinds of lesson page.** New lessons follow the first.

1. *Stepped lessons* (`app/basics/*`, Section 1). The page is a server component: `<Doc at={n}>` holding one `<Topic of={n} id="...">` per step.
   - `lib/course.ts` is the source of truth. It holds the sections, lessons and topics, and feeds the home page, footer, contents list, step headings, takeaways (`keep`) and leading questions (`then`). Each `<Topic id>` must match an id there. To add a step, edit both files.
   - `components/Stage.tsx` shows one topic at a time, keeps it in the address (`#topic`), restores the reader’s place, and draws the dock and finish screen. `Trail` is the progress curve.
   - Interactives are client components: `Land`, `FitLine`, `Cases`, `Groups` and `Vote` use data from `lib/play.ts`; `Algos` compares the small models in `lib/algos.ts`; `Ask` is one question, `Sorter` a set of quick ones.
   - History appears only in the first lesson, as a story: `components/Story.tsx` with chapters from `lib/history.ts`. `Develop` forms each picture out of dots; chapters without a free photo use a dot drawing. Use only freely licensed photos (saved in `public/history/`, cropped 4:5) and always keep the credit, source link and licence.
2. *Long scrolling pages* (`app/linear-regression`, `app/start/*`), parked for Section 3 and not linked. They are full-width `.scene` sections (plain, `.tint` or `.dark`), each holding one client component.
   - `lib/cases.ts` defines the "what if" datasets of `/linear-regression`; `components/Lab.tsx` renders them. To add a case, add its dataset to `sets` in `lib/data.ts`, an entry in `cases`, and a `<id>Fix` formula in `lib/formulas.ts` if it has a fix.
   - `components/Lesson.tsx` frames `app/start/*`, with data in `lib/first-look.ts`.

**Data.** `lib/stats.ts` has the pure math and the seeded random generator. Datasets are seeded, so every visitor sees the same points and the lesson text can make claims about them. If you change a seed or generator, check that the text is still true.

**Home page.** `components/Paint.tsx` is the cover, a small live classifier. `Curriculum` opens one section at a time; `/#<section id>` opens it from a link.

**Progress.** `lib/place.ts` stores finished topics and the last place in each lesson in localStorage; accounts, when added, connect there. A place is kept for ten later page openings. Next.js can scroll to the top late, so `Stage` holds the restored position briefly. Do not add `scroll-behavior: smooth` to `html`: it made new pages open near the bottom.

**Plots.** Every chart goes through `Plot` in `components/Plot.tsx`. It measures its width, so one SVG unit is one pixel, and passes a `Scale` to a render function. `s.x`/`s.y` convert data to pixels, `s.ix`/`s.iy` convert back. Use `Handle` for anything draggable: it covers pointer capture, touch and arrow keys. `useEased` animates numbers and respects reduced motion.

**Formulas.** `lib/formulas.ts` renders KaTeX to HTML strings. Import it only from server components and pass the strings down as props to `<Tex html={...} />`. Client components may import only its `Formulas` type; importing the module itself ships KaTeX to the browser.

**Styling and themes.** Everything is in `app/globals.css`, with no CSS framework.

- Colors are variables at the top of the file, one block per theme. Use them instead of fixed values. Dark is the default; light is the visitor’s choice, stored in localStorage and applied by an inline script in `app/layout.tsx` before the first paint.
- `.dark` applies the dark block to one part of a page in either theme (the dock, parked `.scene.dark` sections).
- Canvases read colors with `colors()` from `lib/theme.ts` and must redraw on the `themechange` event.
- `flip()` in the same file runs the theme change: a View Transition with a canvas of dust on top. It switches at once where that is unsupported or motion is reduced.
- `Nav` takes section links (`#draw`) or page links, and picks its tone from the `.scene` behind it, so every section needs the `scene` class.

## Lesson conventions

- Color carries meaning on every chart: ink is data, blue is the line, orange is error, green is the better fit. Clusters are the exception: they use `--g0` to `--g4`, always with a different shape too.
- Logo: `components/Logo.tsx` is the vector version of `logo designs/N1 - Curve.pdf`; use `--brand-blue`, `--brand-ink` and `--brand-orange` for it. The ball on the curriculum curve is the ball in the logo.
- Names in the curriculum are the standard terms (Regression, Clustering), so people can search for them.
- Look: every page shares the home page’s look (reference: smallest.ai): fine dots (`Paint`, `Grain`, `Dust`, `Develop`), light headline weight, pill buttons, glass panels with hairline edges, a dark dock. Sections are large cards; the lessons inside them are rows in one wide tray, in the same theme, so parent and child never look alike. Real `backdrop-filter` blur is only for the header, the dock and the cover’s palette, because it is slow on large areas. No badges, gradient text or tiny uppercase labels.
- Dot pictures always start scattered and then gather; never show the finished picture first. `Grain` rests about 90% scattered and gathers almost completely on hover, focus or opening.
- A lesson must not feel like a book: one topic on screen at a time. Use an interactive only when it teaches something no other one does, usually one per topic. Every topic ends with one takeaway (`keep` in `lib/course.ts`), and the last screen collects them.
- Teach everything as a story. Each lesson is one thread, not a list of facts: a person, a place or a problem, something that goes wrong, then the idea that fixes it. Every topic ends with a question (`then` in `lib/course.ts`) that the next topic answers, and every history chapter does the same (`then` in `lib/history.ts`). Keep it true: no invented scenes or quotes.
- Learners predict before they see the answer.
- The theory level shows the basic formulas and explains each symbol with a real example. Derivations belong in the math level.
- Apple devices get San Francisco from the system font stack and everyone else gets Inter. Apple's license does not allow serving San Francisco as a web font.

## Quiet launch

The site is live but unannounced. Search engines are blocked in two places, and both must be removed for the public launch: `robots` in `app/layout.tsx` and `X-Robots-Tag` in `public/_headers`.
