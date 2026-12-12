export type GridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

type Sml = "small" | "medium" | "large";
type Lrtp = "left" | "right" | "top" | "bottom";
type FullSizeRange = "tiny" | "small" | "medium" | "large" | "extra";

type AlignValue = "left" | "right" | "center" | "top" | "bottom" | "middle";
type PositionValue = "left" | "right" | "top" | "bottom" | "center" | "middle" | "front" | "back";
type PaddingMarginSize =
    | boolean
    | "no"
    | "tiny"
    | "small"
    | "medium"
    | "large"
    | Lrtp
    | "horizontal"
    | "vertical";
type FlexDirectionValue = "row" | "column" | "horizontal" | "vertical";
type RoundValue = boolean | "no" | "small" | "large" | Lrtp;
type DisplayBreakpoint = "s" | "m" | "l";
type TextAttribute =
    | "italic"
    | "bold"
    | "underline"
    | "overline"
    | "upper"
    | "lower"
    | "capitalize"
    | "link"
    | "inverse-link"
    | "truncate"
    | `${Sml}-text`
    | `${"no" | FullSizeRange}-line`;

type Colors =
    | "amber"
    | "blue"
    | "blue-grey"
    | "brown"
    | "cyan"
    | "deep-orange"
    | "deep-purple"
    | "green"
    | "grey"
    | "indigo"
    | "light-blue"
    | "light-green"
    | "lime"
    | "orange"
    | "pink"
    | "purple"
    | "red"
    | "teal"
    | "yellow";

type Shade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | "";
type ColorToProps<Color extends string> = `${Color}${Shade}`;

type ThemedColorBgs =
    | `${"primary" | "secondary" | "tertiary" | "error"}${"" | "-container"}`
    | "surface"
    | "surface-variant"
    | "surface-dim"
    | "surface-bright"
    | `surface-container${"" | "-lowest" | "-low" | "-high" | "-highest"}`
    | `inverse-${"surface" | "primary"}`
    | "background"
    | "fill"
    | "transparent"
    | "black"
    | "white";

type ThemedBorderTextColors =
    | "primary"
    | "secondary"
    | "tertiary"
    | "error"
    | "inverse-primary"
    | "transparent"
    | "black"
    | "white";

export type BeerTextColor = Colors | ThemedBorderTextColors;

export interface sharedBeerCSSProps {
    align?: AlignValue | AlignValue[];
    position?: PositionValue | PositionValue[];
    positioning?: "absolute" | "fixed";
    theme?: "light" | "dark";
    background?: ColorToProps<Colors> | ThemedColorBgs;
    textColor?: BeerTextColor;
    borderColor?: BeerTextColor;
    ripple?: boolean | "slow" | "fast";
    scroll?: boolean;
    shadow?: boolean | Lrtp;
    elevate?: boolean | "no" | Sml;
    blur?: boolean | "small" | "large";
    border?: boolean;
    round?: RoundValue | RoundValue[];
    opacity?: boolean | Sml;
    zoom?: boolean | FullSizeRange;
    wave?: boolean;
    shape?: "circle" | "square";
    direction?: FlexDirectionValue;
    flexDirection?: FlexDirectionValue;
    space?: boolean | "no" | FullSizeRange;
    padding?: PaddingMarginSize | PaddingMarginSize[];
    margin?: PaddingMarginSize | "auto" | (PaddingMarginSize | "auto")[];
    width?: "auto" | "responsive" | Sml;
    height?: "auto" | Sml;
    wrap?: boolean;
    displayOn?: DisplayBreakpoint | DisplayBreakpoint[];
    beerSize?: FullSizeRange;
    active?: boolean;
    textAttributes?: TextAttribute | TextAttribute[];
    gridSmall?: GridSpan;
    gridMedium?: GridSpan;
    gridLarge?: GridSpan;
}

type ClassNameMap = {
    [K in keyof sharedBeerCSSProps]-?: (
        v: NonNullable<sharedBeerCSSProps[K]>
    ) => string;
};

const raw = (v: string | string[]): string =>
    Array.isArray(v) ? v.filter(Boolean).join(" ") : v;

const suffix = (base: string, noOnFalse = false) => {
    const one = (v: string | boolean | undefined): string => {
        if (v == null || v === "") return "";
        if (v === true || v === base) return base;
        if (v === false) return noOnFalse ? `no-${base}` : "";
        return v.endsWith(`-${base}`) ? v : `${v}-${base}`;
    };
    return (v: string | boolean | (string | boolean)[] | undefined): string =>
        Array.isArray(v) ? v.map(one).filter(Boolean).join(" ") : one(v);
};

const directionMapper = (v: FlexDirectionValue): string => {
    if (v === "row" || v === "horizontal") return "horizontal";
    if (v === "column" || v === "vertical") return "vertical";
    return "";
};

const paddingMarginSuffix = (base: string) => {
    const baseSuffix = suffix(base, false);
    const one = (v: PaddingMarginSize | "auto" | undefined): string => {
        if (v === "medium") return base;
        return baseSuffix(v as string | boolean | undefined);
    };
    return (
        v: PaddingMarginSize | "auto" | (PaddingMarginSize | "auto")[] | undefined
    ): string => (Array.isArray(v) ? v.map(one).filter(Boolean).join(" ") : one(v));
};

const widthMapper = (v: NonNullable<sharedBeerCSSProps["width"]>): string =>
    v === "responsive" ? "responsive" : `${v}-width`;

const classNameMap = {
    align: suffix("align"),
    position: raw,
    positioning: raw,
    theme: raw,
    background: raw,
    textColor: suffix("text"),
    borderColor: suffix("border"),
    ripple: suffix("ripple"),
    scroll: suffix("scroll", true),
    shadow: suffix("shadow"),
    elevate: suffix("elevate", false),
    blur: suffix("blur"),
    border: suffix("border", true),
    round: suffix("round", false),
    opacity: suffix("opacity", true),
    zoom: suffix("zoom", false),
    wave: suffix("wave", true),
    shape: raw,
    direction: directionMapper,
    flexDirection: directionMapper,
    space: suffix("space", true),
    padding: paddingMarginSuffix("padding"),
    margin: paddingMarginSuffix("margin"),
    width: widthMapper,
    height: suffix("height"),
    wrap: suffix("wrap", true),
    displayOn: raw,
    beerSize: raw,
    active: suffix("active", false),
    textAttributes: raw,
    gridSmall: (v) => `s${v}`,
    gridMedium: (v) => `m${v}`,
    gridLarge: (v) => `l${v}`,
} satisfies ClassNameMap;

const BEER_PROP_KEYS = new Set<string>(Object.keys(classNameMap));

export function beerPropsToClassName(props: sharedBeerCSSProps): string {
    const classes: string[] = [];

    for (const key of BEER_PROP_KEYS) {
        const value = props[key as keyof sharedBeerCSSProps];
        if (value === undefined) continue;
        const mapper = classNameMap[key as keyof typeof classNameMap] as (v: unknown) => string;
        const mapped = mapper(value);
        if (mapped) classes.push(mapped);
    }

    return classes.join(" ");
}

export function splitBeerProps<T extends sharedBeerCSSProps & { className?: string }>(
    props: T
): {
    beerClassName: string | undefined;
    restProps: Omit<T, keyof sharedBeerCSSProps | "className">;
} {
    const rest: Record<string, unknown> = {};
    const beerProps: sharedBeerCSSProps = {};

    for (const [key, value] of Object.entries(props)) {
        if (key === "className") continue;
        if (BEER_PROP_KEYS.has(key)) {
            (beerProps as Record<string, unknown>)[key] = value;
        } else {
            rest[key] = value;
        }
    }

    const beerClassName = [beerPropsToClassName(beerProps), props.className]
        .filter(Boolean)
        .join(" ") || undefined;

    return {
        beerClassName,
        restProps: rest as Omit<T, keyof sharedBeerCSSProps | "className">,
    };
}
