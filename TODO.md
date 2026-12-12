Nee dit is geen ai, ik heb gwn geen zin om gh issues te maken.

components:
- [x] Badge (via classnames)
- [x] Button
- [x] Card
- [x] Checkbox
- [x] Chip (via button)
- [x] Dialog
- [x] Divider
- [x] Expansion (niet nodig, geen extra styling dan de default html details/summary)
- [x] Fieldsets
- [x] Icon
- [x] Input
- [] Layout
- [x] List
- [] Main layout
- [] Media
- [x] Menu
- [x] Navigation
- - [x] navigation rows
- - [x] navigation bar
- - [x] navigation rail
- - [x] navigation tabs
- [] Overlay
- [x] Progress
- [x] Radio
- [x] Select
- [] Shape
- [x] Slider
- [x] Snackbar (als toast)
- [x] Steppers
- [x] Switch
- [-] Table (imo niet nodig, kan via classnames)
- [x] Tabs
- [-] Textarea (is gwn niet mooi)
- [x] Tooltip

overige todo's voor 3.0.0:
- [x] fix dialogs!!

todo's voor volgende versie (full BeerCSS support via elements):

al gedaan:
- [x] `sharedBeerCSSProps` + `splitBeerProps` op alle bestaande componenten
- [x] `Box` (polymorfische wrapper met alle global helpers)
- [x] `Grid`, `GridItem` & `GridCard`
- [x] `Text` (`.h1`-`.h6`, `p`, alle losse text attributes, `color`)
- [x] `Textarea` (`.field` + `<textarea>`)
- [x] `Table` (`border`, `stripes`, `space`, `scrollable`)
- [x] `Media` (`img`, `video`, `svg`, `tiny`-`extra`, `responsive`, `emptyState`)
- [x] `Shape` (`.shape` met alle M3 Expressive shapes, `rotate`, `max`)
- [x] `Chip` (`.chip`, `fill`, `selected`, `icon`, `trailingIcon`, `avatar`)
- [x] `Badge` (`.badge`, `min`, `inline`/`.none`, `position`, `border`)
- [x] `Divider` (`<hr>`, `size`: `small`/`medium`/`large`, `vertical`)
- [x] `Icon` (standaard Material Symbols `<i>` met `name`/`icon`, `fill`, `size`)
- [x] `Row` (`.row`, `space`, `wrap`, `min`)
- [x] `MainLayout` / `Header` / `Footer` / `Main` (`.fixed`, `.min`, grid-areas)
- [x] `Toolbar` & `ButtonGroup` (`Toolbar.Item`, `nav.toolbar`, `nav.group`, `nav.group.connected`)
- [x] `Overlay` (`.overlay`, `open`, `blur`, `onClose`)
- [x] `Expansion` (`<details>` + `<summary>`, `summary`)

uitbreidingen op bestaande componenten & global props:
- [x] `Tabs` exporteren in `src/index.ts`
- [x] `<Menu>` als echte JSX-component (met `Menu.Item` / `Menu.Divider`) + `SplitButton` dropdown open/dicht gefixt
- [x] `.absolute` / `.fixed` (`positioning`) toevoegen aan `sharedBeerCSSProps`
- [x] Component-specifieke `.max` varianten (`Progress` `full`, `Slider` `full`, `Dialog` `max` + declaratieve `<Dialog>`)
- [x] `navItem` uitgebreid met `badge` & `href` + keyboard/a11y support

theming & providers:
- [x] `useBeerTheme()` / `BeerThemeProvider` in `BeerProviders` (dark/light/auto + `material-dynamic-colors`, zonder `ui()`)
- [x] Multi-toast queue & dialog stacking in `ToastProvider` / `DialogProvider`

release & DX cleanup:
- [x] `forwardRef` toevoegen aan `Button`, `Card` en alle `formItems`
- [x] `sb_*` helpers uit `src/types.ts` verplaatsen (voorkomt `storybook/internal/csf` lek in `dist/types.d.ts`)
- [x] `chromatic` verplaatsen naar `devDependencies` in `package.json`
- [x] `README.md` updaten (`BeerProvider` → `BeerProviders` + docs voor nieuwe componenten)
