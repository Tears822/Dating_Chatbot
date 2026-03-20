# Using uiverse.io Components in This Project

**uiverse.io** is a library of open-source UI elements. You can copy code as **HTML/CSS**, **Tailwind**, **React**, or **Figma**. This project uses **Next.js + React + Tailwind**, so the best fit is **React** or **Tailwind** from uiverse.

---

## How to use uiverse.io here

### 1. Find a component

- Go to [uiverse.io](https://uiverse.io) or [uiverse.io/elements](https://uiverse.io/elements).
- Use tags to narrow down: e.g. **button**, **card**, **gradient**, **dark**, **animated**, **input**.
- For this app’s style, try: **gradient**, **purple**, **dark**, **minimal**, **card**.

### 2. Get the code

- Open the element page (e.g. `https://uiverse.io/username/element-name`).
- Click **“Get code”**.
- Choose **React** or **Tailwind** (prefer **Tailwind** so it matches our design system).

### 3. Add it to the project

- **Tailwind:** Copy the snippet into a new or existing component in `frontend/src/components/`. Replace any hardcoded colors with our tokens:
  - `#7C3AED` → `primary` or `bg-primary`
  - `#EC4899` → `secondary` or `bg-secondary`
  - Dark backgrounds → `bg-bg-deep`, `bg-surface`, `bg-surface-light`
  - Text → `text-white`, `text-text-secondary`, `text-text-muted`
- **React (with inline CSS):** Paste the React component, then replace inline styles with Tailwind classes using the same tokens above.

### 4. Use our design tokens

So uiverse components match the landing/chat style, use these from `tailwind.config.ts` and `globals.css`:

| Token            | Usage                    | Tailwind class / CSS var   |
|------------------|--------------------------|----------------------------|
| Primary          | Buttons, links, accents  | `bg-primary`, `text-primary`, `border-primary` |
| Secondary        | Pink accent, gradients   | `bg-secondary`             |
| Gradient         | CTAs, highlights        | `bg-gradient-to-r from-primary to-secondary` |
| Background deep  | Page background          | `bg-bg-deep`               |
| Surface          | Cards, header, inputs   | `bg-surface`, `bg-surface-light` |
| Text             | Primary / secondary / muted | `text-white`, `text-text-secondary`, `text-text-muted` |
| Glow             | Hover, focus             | `shadow-glow-pink`, `shadow-glow-violet` |

---

## Example: uiverse button → our CTA

**From uiverse (Tailwind):** a gradient button with custom purple/pink colors.

**In this project:** use the same structure but with our tokens:

```tsx
<button className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:scale-105 hover:shadow-glow-pink transition-all">
  Start chatting
</button>
```

---

## Where to put uiverse-based components

- **Landing:** `frontend/src/components/landing/` (e.g. a new `UiverseButton.tsx` or reuse in HeroSection, FinalCTA).
- **Chat UI:** `frontend/src/components/` (e.g. ChatInput, ChatMessage, SettingsModal).
- **Shared:** `frontend/src/components/ui/` (if you create a small UI library: buttons, cards, inputs).

---

## If you share a uiverse link or paste

If you send a **link to a uiverse element** or **paste the code** (React or Tailwind), the next step is to:

1. Turn it into a React component in the right folder.
2. Replace colors with our design tokens.
3. Wire it to your app (e.g. `Link` to `/chat`, or `onClick` handlers).

You can say e.g.: “Use this uiverse button: [link]” or “I pasted a card from uiverse below, adapt it for the Features section.”
