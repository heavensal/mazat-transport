# Design and styling rules

- Build interfaces mobile-first. Add responsive Tailwind variants only when the layout has room to change.
- Use standard Tailwind utility classes for layout, spacing, typography, colours, states, and responsive behavior.
- Do not use Tailwind arbitrary values such as `w-[347px]`, `text-[#123456]`, or `bg-[rgb(...)]` unless the user explicitly requests that exact exception.
- `src/styles/global.css` is the single global style entry point. It imports Tailwind and contains the site theme plus rules that genuinely apply across the site.
- When the user defines theme colours, add them to the theme in `global.css`. Choose and verify foreground/background combinations with sufficient contrast at that time; do not reopen already approved theme choices during ordinary interface work.
- Keep component layout in Tailwind classes. Use component-scoped CSS only for a pseudo-element, complex selector, or behavior Tailwind cannot express clearly.
- Do not use inline layout, spacing, typography, or colour styles. An inline style is allowed only for a value that is genuinely dynamic at runtime, such as a supplied background-image URL.
- Prefer Tailwind transitions and built-in animations. Add custom keyframes only when explicitly requested, and include a `prefers-reduced-motion` fallback.
- Project-specific colours, animations, one-off components, and visual exceptions belong to the relevant component or client brief, not to this shared rule.
- Building a visual section does not trigger SEO, GEO, or accessibility optimisation. Optimise media, alternatives, contrast, semantics, performance, metadata, and robots only through an explicitly requested optimisation pass.
