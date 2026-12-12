import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type RowOwnProps<E extends React.ElementType = "div"> = sharedBeerCSSProps & {
    as?: E;
    min?: boolean;
};

export type RowProps<E extends React.ElementType = "div"> = RowOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof RowOwnProps<E>>;

type RowComponent = <E extends React.ElementType = "div">(
    props: RowProps<E>
) => React.ReactNode;

export const Row = React.forwardRef(function Row<E extends React.ElementType = "div">(
    { as, min, children, ...props }: RowProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "div") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps(
        props as sharedBeerCSSProps & { className?: string }
    );

    const classes = ["row", min ? "min" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ");

    return (
        <Component ref={ref} className={classes} {...restProps}>
            {children}
        </Component>
    );
}) as RowComponent;

export default Row;
