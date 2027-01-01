# Decisions

## Next.js with one static page per language

The page could be built with a lighter tool such as Astro. I chose Next.js because it is what I use for production work. The cost is that visitors download the framework's JavaScript, although only the theme switch needs it and the page is readable without it.

## No translation library

There are two languages and one page. Typed content files do the job, and a missing translation fails the type check.

## Logical CSS instead of a right-to-left stylesheet

Spacing and alignment use `inline-start` and `inline-end`, so the layout mirrors when the language does. Arabic only overrides line height and letter spacing, because its letters join.

## Light and dark themes in CSS

Each colour is defined once with `light-dark()`, and the page follows the system setting by default. The switch only sets `data-theme` on the page and saves the choice. A short inline script applies a saved choice before the first paint, so the page doesn't flash the wrong theme.

## Browser tests only

What matters here is what people see: direction, contrast, layout and links. Tests in a real browser cover that better than unit tests of static components.
