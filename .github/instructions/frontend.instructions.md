---
description: "Use when working on the React and TypeScript frontend."
name: "Frontend AI Workflow"
applyTo: "frontend/**/*"
---

# Frontend AI Workflow

## Model preference

- When available, use GPT-5.6 Luna for frontend coding tasks.

## React and TypeScript
- Don't place App.tsx inside a components folder.
- Define React components as const arrow functions.
- Place every component in its own folder named after the component, with the
  component file located inside that folder.
- Prefer explicit TypeScript prop types and preserve strict type safety.
- Keep components focused and reuse existing components, hooks, contexts, and
  utilities before introducing new abstractions.
- Keep side effects in hooks or the owning data layer rather than in render
  logic.
- Preserve accessible semantics, labels, keyboard interaction, and meaningful
  loading, empty, and error states.

Use this style for components:

```tsx
type ExampleProps = {
  title: string;
};

const Example = ({ title }: ExampleProps) => {
  return <h2>{title}</h2>;
};

export default Example;
```

## Styling

- Use Tailwind utility classes for new or changed frontend styling.
- Prefer existing shared design patterns and reusable class combinations over
  one-off styling.
- Do not migrate existing CSS to Tailwind as part of an unrelated change.
- If Tailwind is not configured for the area being changed, make only the
  smallest setup change required by the task; do not add a second styling
  system.

## Validation

- Run the narrowest relevant frontend test or build after changes.
- Add or update focused React tests for new user-visible behavior and important
  loading, error, or accessibility states.
- Keep frontend changes independent from backend changes unless the API
  contract requires a coordinated update.
