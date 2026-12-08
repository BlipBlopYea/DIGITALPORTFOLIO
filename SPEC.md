# Spec: GE-Elect 3 Digital Portfolio — V1

## Objective

Create a responsive, single-page digital portfolio for Lorenz Albert Yap's GE-Elect 3 Final Summative Assessment (BSIS 3D, Davao del Norte State College). The primary audience is the instructor grading the assessment, with classmates and other readers as secondary audiences. The page succeeds when all three rubric areas and references are easy to locate, the supplied content is preserved, and the page remains readable on mobile and desktop.

## Tech Stack

- Plain static HTML, CSS, and JavaScript; no framework, backend, or external runtime dependency.
- Use semantic HTML and CSS for navigation and responsive layout. Add JavaScript only if an approved interaction cannot be provided natively.
- Target GitHub Pages. The current workspace is not connected to a Git repository, so publishing is deferred until the user supplies or approves a repository connection.
- Approved palette proportions: approximately 60% jet black, 30% soft white, and 10% flame orange `#FE5101`.

## Commands

- Build: none; this is a static site.
- Local preview: open `index.html` in a modern desktop or mobile browser.
- Test: use the project's available checks if any; otherwise follow the manual responsive, keyboard, link, and content verification in Testing Strategy.
- Deploy: publish the static site through GitHub Pages after a repository is connected. Do not create or publish a repository without explicit authorization.

## Project Structure

```text
index.html       → Accessible single-page portfolio content and structure
styles.css       → Color tokens, typography, responsive layout, and interaction states
assets/images/   → User-provided portfolio images only; empty until assets are supplied
SPEC.md          → Approved product and implementation requirements
tasks/plan.md    → Architecture and implementation phases
tasks/todo.md    → Acceptance criteria and verification checklist
```

No separate application script is planned unless a real interaction requirement emerges.

## Code Style

- Use native HTML landmarks and links, a single `h1`, and sequential heading levels.
- Use CSS custom properties for the named palette and a consistent spacing scale.
- Prefer straightforward, content-first markup over framework-like abstractions or decorative cards.
- Keep reference labels and portfolio prose exactly as supplied, except for the two confirmed complete URL labels in references 4 and 7. Their link targets remain unchanged.

```html
<main id="main-content">
  <section id="cartoons" aria-labelledby="cartoons-title">
    <h2 id="cartoons-title">Understanding Philippine Popular Culture in Cartoons</h2>
    <!-- Preserve the user's supplied section copy and source details. -->
  </section>
</main>
```

## Testing Strategy

- No test runner or additional dependency is required for this static content surface.
- Compare all rendered headings, prose, comparison values, and the nine references against the user's supplied content.
- Check the seven labeled image slots: three cartoons, two performers, and two Panabo locations. Missing assets must remain honest placeholders with no fabricated image, credit, or factual alt text.
- Inspect at 320px, 768px, 1024px, and 1440px widths and at 200% zoom; check that the comparison remains readable and the page has no horizontal overflow.
- Test navigation and all links by keyboard, verify visible focus and heading/landmark structure, and check color contrast for actual text and controls.
- Verify `prefers-reduced-motion` is respected if any non-essential motion is added.

## Boundaries

- **Always:** preserve supplied portfolio wording and source details; keep references in order; use clear placeholders for missing images; use semantic and keyboard-accessible HTML; maintain the approved palette and responsive behavior.
- **Ask first:** changing factual copy or reference targets; adding external dependencies, analytics, a backend, or new features; sourcing or generating images; initializing or connecting a Git repository; publishing the site.
- **Never:** fabricate facts, citations, image credits, or photographs; silently rewrite the user's analysis; publish to GitHub Pages without an available repository and explicit authorization.

## Success Criteria

- All three rubric areas are present and navigable: Philippine cartoons; Filipino vs. foreign performers; and Panabo City's experience economy through Marxism and Functionalism.
- All supplied subsections, comparison rows, the personal interpretation note, and all nine references appear in the intended order without unapproved copy edits.
- Seven labeled image/caption/source slots are available, and no placeholder is mistaken for a real asset.
- The palette uses the approved black/white/orange roles with readable contrast.
- The page works at mobile, tablet, desktop, and 200% zoom without content loss or horizontal page overflow.
- Keyboard navigation, visible focus, semantic landmarks, headings, and link text are usable.
- The site is ready for GitHub Pages, with actual publishing deferred until a repository is connected.

## Out of Scope (Deferred)

- Researching or fact-checking the supplied content; the user identifies it as sourced and requests exact copy placement.
- Creating or sourcing portfolio images; the user will supply the assets.
- Backend features, visitor accounts, analytics, or content management.
- GitHub Pages publication until the user provides or authorizes a repository connection.
- Copy editing beyond the confirmed visible URL label correction for references 4 and 7.

## Open Questions

- Which image files should be placed in the seven planned media slots?
- When ready to publish, which GitHub repository should host the site?
