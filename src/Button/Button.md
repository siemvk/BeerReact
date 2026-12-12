# Button

`<Button>` is the primary action component in BeerReact. It supports all native HTML `<button>` attributes, `ref` forwarding, and all global BeerCSS props via `sharedBeerCSSProps`.

## Usage

```tsx
import { Button } from "@siemsiem/beerreact";

<Button variant="primary" icon="add">
  Create
</Button>
```

## Props

### `variant` (optional)
`"primary" | "transparent" | "link" | "chip" | "fab" | "extended-fab"`

### `icon` (optional)
Material Symbols icon name rendered inside the button.

```tsx
<Button icon="home">Home</Button>
```

### `fab` & `extendedFab` (optional)
Renders a Floating Action Button (automatically sets extra sizing). Combine with `shape="circle"` or `shape="square"` for icon-only FABs:

```tsx
<Button fab icon="add" shape="circle" />
<Button extendedFab icon="navigation">Navigate</Button>
```

### `tooltip` (optional)
Pass a `<Tooltip>` element directly:

```tsx
<Button icon="info" tooltip={<Tooltip position="bottom">More info</Tooltip>}>
  Info
</Button>
```

### Global BeerCSS Props
Use `size` (`"small" | "medium" | "large" | "extra"`), `round` (`true | "no" | "small" | "large" | "left" | "right" | "top" | "bottom"`), `ripple` (`true | "slow" | "fast"`), `shape` (`"circle" | "square"`), `active`, `responsive`, `vertical`, `background`, `textColor`, `elevate`, etc.
