import React from "react";
import { size } from "../types";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type ShapeVariant =
    | "arch"
    | "arrow"
    | "boom"
    | "bun"
    | "burst"
    | "circle"
    | "clamshell"
    | "diamond"
    | "fan"
    | "flower"
    | "gem"
    | "ghost-ish"
    | "heart"
    | "leaf-clover4"
    | "leaf-clover8"
    | "leaft-clover8"
    | "loading-indicator"
    | "oval"
    | "pentagon"
    | "pill"
    | "pixel-circle"
    | "pixel-triangle"
    | "puffy"
    | "puffy-diamond"
    | "semicircle"
    | "sided-cookie4"
    | "sided-cookie6"
    | "sided-cookie7"
    | "sided-cookie9"
    | "sided-cookie12"
    | "slanted"
    | "soft-boom"
    | "soft-burst"
    | "square"
    | "sunny"
    | "triangle"
    | "very-sunny";

export type ShapeOwnProps<E extends React.ElementType = "div"> = Omit<
    sharedBeerCSSProps,
    "shape"
> & {
    as?: E;
    shape?: ShapeVariant;
    size?: "tiny" | size;
    rotate?: boolean | "slow" | "fast";
    max?: boolean;
};

export type ShapeProps<E extends React.ElementType = "div"> = ShapeOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof ShapeOwnProps<E>>;

type ShapeComponent = <E extends React.ElementType = "div">(
    props: ShapeProps<E>
) => React.ReactNode;

export const Shape = React.forwardRef(function Shape<E extends React.ElementType = "div">(
    { as, shape = "circle", size, rotate, max, beerSize, children, ...props }: ShapeProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "div") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
    } as sharedBeerCSSProps & { className?: string });

    // BeerCSS v5.0.3 uses `.leaft-clover8` in shape.css
    const resolvedShape = shape === "leaf-clover8" ? "leaft-clover8" : shape;
    const rotateClass =
        rotate === true
            ? "rotate"
            : rotate === "slow"
              ? "slow-rotate"
              : rotate === "fast"
                ? "fast-rotate"
                : undefined;

    const classes = [
        "shape",
        resolvedShape,
        rotateClass,
        max ? "max" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <Component ref={ref} className={classes} {...restProps}>
            {children}
        </Component>
    );
}) as ShapeComponent;

export default Shape;
