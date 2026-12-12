# BeerReact

Make websites with Material 3 components with ease in React — powered by [BeerCSS](https://www.beercss.com/) with full TypeScript support, `ref` forwarding, and typed global helper props.

---

## Installation

```bash
npm install @siemsiem/beerreact
```

Wrap your app in `BeerProviders` if you use dialogs, toasts, or dynamic theming, and make sure BeerReact's stylesheet and the Material Symbols icon font are loaded:

```tsx
import { BeerProviders } from "@siemsiem/beerreact";
import "@siemsiem/beerreact/style.css";

export default function App() {
  return (
    <BeerProviders initialMode="auto">
      <YourApp />
    </BeerProviders>
  );
}
```

In your `index.html`, include Google Material Symbols (BeerCSS's default `--font-icon` is `"Material Symbols Outlined"`):

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
/>
```

---

## Global BeerCSS Props (`sharedBeerCSSProps`)

Every BeerReact element accepts `sharedBeerCSSProps` directly as typed React props and merges them cleanly with `className` (no raw BeerCSS class memorization required):

| Prop | Values | Example |
| --- | --- | --- |
| `padding` / `margin` | `boolean \| "no" \| "tiny" \| "small" \| "medium" \| "large" \| "left" \| "right" \| "top" \| "bottom" \| "horizontal" \| "vertical"` (or array; `margin` also `"auto"`) | `padding="medium"`, `margin={["top", "small"]}` |
| `align` | `"left" \| "right" \| "center" \| "top" \| "bottom" \| "middle"` (or array) | `align="center"`, `align={["center", "middle"]}` |
| `position` | `"left" \| "right" \| "top" \| "bottom" \| "center" \| "middle" \| "front" \| "back"` (or array) | `position={["top", "right"]}` |
| `positioning` | `"absolute" \| "fixed"` | `positioning="fixed"` |
| `direction` | `"row" \| "column" \| "horizontal" \| "vertical"` (`flexDirection` alias also supported) | `direction="row"` |
| `wrap` | `boolean` | `wrap` |
| `background` | Palette colors (`"red"`, `"blue4"`, …) & M3 tokens (`"primary"`, `"primary-container"`, `"surface"`, `"surface-container"`, `"fill"`, `"transparent"`, …) | `background="primary-container"` |
| `textColor` / `borderColor` | Palette colors & theme tokens (`"primary"`, `"secondary"`, `"error"`, `"red"`, …) | `textColor="primary"` |
| `border` | `boolean` | `border` |
| `round` | `boolean \| "no" \| "small" \| "large" \| "left" \| "right" \| "top" \| "bottom"` (or array) | `round="small"`, `round` |
| `shape` | `"circle" \| "square"` | `shape="circle"` |
| `elevate` | `boolean \| "no" \| "small" \| "medium" \| "large"` | `elevate="small"` |
| `shadow` | `boolean \| "left" \| "right" \| "top" \| "bottom"` | `shadow` |
| `blur` | `boolean \| "small" \| "large"` | `blur="small"` |
| `opacity` | `boolean \| "small" \| "medium" \| "large"` | `opacity="medium"` |
| `zoom` | `boolean \| "tiny" \| "small" \| "medium" \| "large" \| "extra"` | `zoom="small"` |
| `ripple` | `boolean \| "slow" \| "fast"` | `ripple="fast"` |
| `wave` | `boolean` (`false` = `no-wave`) | `wave={false}` |
| `scroll` | `boolean` (`false` = `no-scroll`) | `scroll` |
| `space` | `boolean \| "no" \| "tiny" \| "small" \| "medium" \| "large" \| "extra"` | `space="small"` |
| `width` | `"auto" \| "responsive" \| "small" \| "medium" \| "large"` | `width="responsive"` |
| `height` | `"auto" \| "small" \| "medium" \| "large"` | `height="small"` |
| `displayOn` | `"s" \| "m" \| "l"` (or array) | `displayOn={["m", "l"]}` |
| `beerSize` | `"tiny" \| "small" \| "medium" \| "large" \| "extra"` | `beerSize="large"` |
| `active` | `boolean` | `active` |
| `theme` | `"light" \| "dark"` | `theme="dark"` |
| `textAttributes` | Typography flags (`"bold"`, `"italic"`, `"truncate"`, `"large-text"`, …) or array | `textAttributes={["bold", "upper"]}` |
| `gridSmall` / `gridMedium` / `gridLarge` | `1` – `12` | `gridSmall={12} gridMedium={6}` |

---

## Components

### Layout & Grids
* **`Box`** — Polymorphic container (`as` defaults to `"div"`) with full `sharedBeerCSSProps` and `ref` forwarding.
* **`Row`** — Horizontal flex row (`min`, `wrap`, `space`).
* **`Grid`, `GridItem` (`Grid.Item`), `GridCard`** — 12-column responsive grid with `s`, `m`, `l` (`1`–`12`) cell spans.
* **`MainLayout`, `Header`, `Main`, `Footer`** — BeerCSS app-shell grid areas (`fixed`, `min`, `responsive`).
* **`Space` & `Divider`** — Spacing helper (`size="tiny" | "small" | "medium" | "large" | "extra"`) and `<hr>` divider (`size`, `vertical`).

```tsx
<MainLayout>
  <Header background="surface-container">
    <Row>
      <Text variant="h6">My App</Text>
    </Row>
  </Header>
  <Main padding="medium">
    <Grid>
      <GridCard s={12} m={6} l={4} border padding>
        <Text variant="h5">Card 1</Text>
      </GridCard>
    </Grid>
  </Main>
</MainLayout>
```

### Typography, Icons & Media
* **`Text`** — Semantic typography with `variant` (`"h1"`–`"h6"` | `"p"`), `size` (`"small" | "medium" | "large"`), `color`, `lineHeight`, and standalone flags (`bold`, `italic`, `underline`, `overline`, `upper`, `lower`, `capitalize`, `link`, `inverseLink`, `truncate`).
* **`Code` & `Blockquote`** — Typed HTML wrappers with `sharedBeerCSSProps`.
* **`Icon` & `StyledIcon`** — Material Symbols `<i>` (`name`/`icon`, `fill`, `size`) and padded container icon.
* **`Shape` & `Media`** — All 36 M3 Expressive shapes (`rotate`: `true | "slow" | "fast"`, `max`) and `<Media as="img" | "video" | "svg">` supporting every `ShapeVariant`, `size`, `responsive`, and `emptyState`.

```tsx
<Text variant="h2" size="small" color="primary" bold>
  Welcome
</Text>
<Media src="/avatar.jpg" alt="Avatar" shape="flower" size="large" rotate="slow" />
<Icon name="notifications" fill size="large">
  <Badge>3</Badge>
</Icon>
```

### Actions, Menus & Data
* **`Button` & `SplitButton`** — Variants (`"primary"`, `"transparent"`, `"link"`, `"chip"`, `"fab"`, `"extended-fab"`), `fab`, `extendedFab`, `size`, `shape`, `round`, `ripple`, `tooltip`, and dropdown `menu` on `SplitButton`.
* **`Chip`** — Assist, filter (`selected` uses M3 `secondary-container` tonal fill), and input chips (`avatar`, `icon`, `trailingIcon`, `onTrailingIconClick`, `fill`, `size`).
* **`Badge`** — Overlay (`position`: `"top-right"`, `"bottom-left"`, …) or `inline` (`.none`), plus dot `min`.
* **`Menu` (`Menu.Item`, `Menu.Divider`)** — Declarative JSX menu with `open`, `onClose`, `closeOnSelect`, `anchor`, `docked`, `fullscreen`, and `noWrap` (plus legacy `menuHelper`).
* **`Card`, `List`, `Expansion`** — Material cards, lists, and `<details>`/`<summary>` accordions.
* **`Table`** — `border`, `stripes`, `space`, `stickyHeader`, and `maxHeight` (automatically enables `.scroll` and defaults `background` to `"surface"`).

```tsx
<Table border stripes stickyHeader maxHeight={240}>
  <thead>
    <tr>
      <th>Name</th>
      <th className="min">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>BeerReact</td>
      <td className="min"><Badge inline background="primary">Ready</Badge></td>
    </tr>
  </tbody>
</Table>
```

### Form Controls
* **`Input`, `Textarea`, `Select`** — Bordered or `fill`, `label`, `output`, `invalid`, `iconPrefix`, `iconSuffix`, `round`, `size`, and native types like `type="file"` on `Input`.
* **`Checkbox`, `Radio`, `Switch`, `Fieldset`** — Accessible form controls with `forwardRef`.
* **`Slider`** — Single-thumb (`value={40} onChange={setVal}`) and range dual-thumb (`value={[min, max]} onChange={([min, max]) => ...}`), `tooltip` (accepts `ReactNode` or `TooltipProps`), `icon`, `vertical`, and `full` (`.max`).

### Navigation
* **`NavRail`, `AutoNavRail`, `NavBar`, `NavTabs`, `Tabs`, `Steppers`, `Toolbar` (`Toolbar.Item`), `ButtonGroup`** — Controlled or uncontrolled (`selectedId`, `initialSelected`, `onSelect`, `onChange`), `navItem` supports `icon`, `text`, `href`, and `badge`.

### Feedback, Dialogs, Toasts & Theming
* **`Overlay` & `Tooltip`** — Backdrop overlay (`open`, `blur`, `onClose`) and rich/directional tooltips.
* **`Progress`** — Linear (`circle={false}` default) or `circle`, `wavy`, `full` (`.max`), automatically determinate when `value` is set and indeterminate when omitted.
* **`useDialog()` & `<Dialog>`** — Stacked imperative dialogs (`pushDialog`, `closeDialog`, `closeAllDialogs`) and declarative `<Dialog open onClose position size max>`.
* **`useToast()`** — Multi-toast queue (`addToast`, `dismissToast`, `clearToasts`) with `type`, `icon`, `duration`, `position`, and `action`.
* **`useBeerTheme()`** — Switch `mode` (`"light" | "dark" | "auto"`), `toggleMode()`, and generate M3 dynamic color palettes via `setThemeColor("#6750a4")`.

```tsx
const { resolvedMode, toggleMode, setThemeColor } = useBeerTheme();
const { addToast } = useToast();
const { pushDialog, closeDialog } = useDialog();
```

---

## Live Examples & Storybook

* Run the interactive Kitchen Sink & demo app locally: `bun run demo` (see `/kitchen-sink` for every element and variant).
* Run Storybook locally: `bun run storybook`, or browse the [Chromatic library](https://www.chromatic.com/library?appId=6a42b161d347720a4abd308a).

## Feedback and help

If you have any feedback or need help, please create an issue or DM me on Discord `@siemvk`.
