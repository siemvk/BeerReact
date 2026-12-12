import React from "react";
import { BeerTextColor, sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type TextVariant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
export type TextSize = "small" | "medium" | "large";
export type TextLineHeight = "no" | "tiny" | "small" | "medium" | "large" | "extra";

export type TextOwnProps<E extends React.ElementType = "span"> = sharedBeerCSSProps & {
    as?: E;
    variant?: TextVariant;
    size?: TextSize;
    color?: BeerTextColor;
    italic?: boolean;
    bold?: boolean;
    underline?: boolean;
    overline?: boolean;
    upper?: boolean;
    lower?: boolean;
    capitalize?: boolean;
    link?: boolean;
    inverseLink?: boolean;
    truncate?: boolean;
    lineHeight?: TextLineHeight;
};

export type TextProps<E extends React.ElementType = "span"> = TextOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof TextOwnProps<E>>;

type TextComponent = <E extends React.ElementType = "span">(
    props: TextProps<E>
) => React.ReactNode;

export const Text = React.forwardRef(function Text<E extends React.ElementType = "span">(
    {
        as,
        variant,
        size,
        color,
        textColor,
        beerSize,
        italic,
        bold,
        underline,
        overline,
        upper,
        lower,
        capitalize,
        link,
        inverseLink,
        truncate,
        lineHeight,
        textAttributes,
        ...props
    }: TextProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? variant ?? "span") as React.ElementType;
    const isHeading = variant !== undefined && variant !== "p";

    const mergedTextAttributes = [
        ...(Array.isArray(textAttributes) ? textAttributes : textAttributes ? [textAttributes] : []),
        italic ? ("italic" as const) : undefined,
        bold ? ("bold" as const) : undefined,
        underline ? ("underline" as const) : undefined,
        overline ? ("overline" as const) : undefined,
        upper ? ("upper" as const) : undefined,
        lower ? ("lower" as const) : undefined,
        capitalize ? ("capitalize" as const) : undefined,
        link ? ("link" as const) : undefined,
        inverseLink ? ("inverse-link" as const) : undefined,
        truncate ? ("truncate" as const) : undefined,
        !isHeading && size ? (`${size}-text` as const) : undefined,
        lineHeight ? (`${lineHeight}-line` as const) : undefined,
    ].filter((v): v is NonNullable<typeof v> => Boolean(v));

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? (isHeading ? size : undefined),
        textColor: textColor ?? color,
        textAttributes: mergedTextAttributes.length > 0 ? mergedTextAttributes : undefined,
    } as sharedBeerCSSProps & { className?: string });

    const variantClass = isHeading ? variant : undefined;
    const classes = [variantClass, beerClassName].filter(Boolean).join(" ") || undefined;

    return <Component ref={ref} className={classes} {...restProps} />;
}) as TextComponent;

export default Text;
