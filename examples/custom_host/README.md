# A host of your own

The eleven sample drawings of `fixtures/drawings/`, as the ADK-Rust home projected them
(`public/surfaces.json`, which `cargo test --test home_tests` checks and
`ADK_UI_WRITE_SURFACES=1 cargo test --test home_tests` rewrites), drawn by
`@zavora-ai/adk-surface-react`'s `DrawnView`:

- with the home's own view of every extension component (charts as the home's SVG chart);
- with `@zavora-ai/adk-ui-react`'s renderers (`adkUiRenderers`);
- with those renderers under one of two approved brand kits (`KitProvider`).

```bash
npm install
npm run dev
npm run typecheck
```

A form's Send only says what it would send here. A real host posts `submitDrawn` to its engine
(`POST /api/surface/commands`), the drawing agent holds the call, and the person decides on the
home's card; see `examples/insight_home.rs` for a home that does.
