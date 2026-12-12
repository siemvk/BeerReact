import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type BadgePosition =
    | "top"
    | "bottom"
    | "left"
    | "right"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";

export type BadgeOwnProps<E extends React.ElementType = "span"> = Omit<
    sharedBeerCSSProps,
    "position"
> & {
    as?: E;
    min?: boolean;
    /** Renders inline (BeerCSS `.none`) instead of absolute overlay. */
    inline?: boolean;
    position?: BadgePosition;
};

export type BadgeProps<E extends React.ElementType = "span"> = BadgeOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof BadgeOwnProps<E>>;

type BadgeComponent = <E extends React.ElementType = "span">(
    props: BadgeProps<E>
) => React.ReactNode;

export const Badge = React.forwardRef(function Badge<E extends React.ElementType = "span">(
    { as, min, inline, position, children, ...props }: BadgeProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "span") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        position: position ? (position.split("-") as sharedBeerCSSProps["position"]) : undefined,
    } as sharedBeerCSSProps & { className?: string });

    const classes = [
        "badge",
        min ? "min" : undefined,
        inline ? "none" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    const { style, ...domRestProps } = restProps as React.HTMLAttributes<HTMLElement>;

    return (
        <Component
            ref={ref}
            className={classes}
            style={inline ? { zIndex: "auto", ...style } : style}
            {...domRestProps}
        >
            {!min && children}
        </Component>
    );
}) as BadgeComponent;

export default Badge;
