# Design log: homepage prompt cards

Running notes on the prompt-card redesign. Newest entries at the bottom.

## 1. Discovery
- Stack: Next.js 16 (App Router), React 19, Tailwind v4 (`@theme inline` tokens in `app/globals.css`).
- The homepage lives in `app/page.tsx`. The four prompt cards were plain `<button>`s mapped from `EXAMPLE_PROMPTS`, using a white frosted-glass style (`bg-white/40`, `text-zinc-700`).
- Existing tokens: `background #3d4128` (dark olive), `brand #8b8f5c` (olive), `accent #ff9385` (coral), `accent-ink #20242e`.
- Problem: light frosted cards on a dark olive page look washed out, have no hierarchy, and all four look identical.
- Behavior to preserve: clicking a card fills the input (`setInput(prompt)`); it does not auto-send.

## 2. Design direction
- Dark glass surface (`bg-black/20`, hairline `border-white/10`) so the cards sit on the olive page instead of fighting it.
- Each card gets an icon chip and a small category label (Whitelist, Token sales, Twitter, Wallet) to give scannable structure.
- Coral accent is used only on interaction: border, icon chip and arrow on hover and focus.
- Standard, accessible details: visible `focus-visible` ring, 44px+ touch height, `motion-reduce` respected, staggered entrance using the existing `fade-in-up` animation.
- Cards moved into their own component, `components/PromptCard.tsx`, so `page.tsx` stays small.

## 3. Implementation
(see entries below)

### 3a. Files changed
- `components/PromptCard.tsx` (new): card component plus the four inline SVG icons (`PROMPT_ICONS`). No new dependencies.
- `app/page.tsx`: `EXAMPLE_PROMPTS` now carries `{ category, prompt, icon }`; the inline button markup is replaced by `<PromptCard />`. Click behavior is unchanged (`setInput`).
- Grid is one column on small phones and two from `sm` up, with `gap-3`.

### 3b. Verification
- `next typegen` followed by `tsc --noEmit`: clean. (Before typegen, `app/share/[id]/page.tsx` reports missing `PageProps`. That is a generated global type and is unrelated to this change.)
- `eslint` on the changed files: 0 errors. The 2 `<img>` warnings in `page.tsx` were already there and were not touched.
- Not done: no visual or browser check in this session, so spacing and contrast are untested on a real screen.

### 4. Possible follow-ups
- Pull the card colors into `@theme` tokens if more glass surfaces are added.
- Replace the header and hero `<img>` tags with `next/image` (separate change).
