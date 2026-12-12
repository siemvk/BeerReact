import React from "react";
import { GridSpan, sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type { GridSpan };

export type GridOwnProps<E extends React.ElementType = "div"> = sharedBeerCSSProps & {
    as?: E;
};

export type GridProps<E extends React.ElementType = "div"> = GridOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof GridOwnProps<E>>;

export type GridItemOwnProps<E extends React.ElementType = "div"> = sharedBeerCSSProps & {
    as?: E;
    s?: GridSpan;
    m?: GridSpan;
    l?: GridSpan;
};

export type GridItemProps<E extends React.ElementType = "div"> = GridItemOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof GridItemOwnProps<E>>;

type GridItemComponent = <E extends React.ElementType = "div">(
    props: GridItemProps<E>
) => React.ReactNode;

export const GridItem = React.forwardRef(function GridItem<E extends React.ElementType = "div">(
    { as, s, m, l, gridSmall, gridMedium, gridLarge, ...props }: GridItemProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "div") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        gridSmall: gridSmall ?? s,
        gridMedium: gridMedium ?? m,
        gridLarge: gridLarge ?? l,
    } as sharedBeerCSSProps & { className?: string });

    return <Component ref={ref} className={beerClassName} {...restProps} />;
}) as GridItemComponent;

type GridBaseComponent = <E extends React.ElementType = "div">(
    props: GridProps<E>
) => React.ReactNode;

type GridComponent = GridBaseComponent & {
    Item: GridItemComponent;
};

const GridBase = React.forwardRef(function Grid<E extends React.ElementType = "div">(
    { as, ...props }: GridProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "div") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps(
        props as sharedBeerCSSProps & { className?: string }
    );

    const classes = ["grid", beerClassName].filter(Boolean).join(" ");

    return <Component ref={ref} className={classes} {...restProps} />;
}) as GridBaseComponent;

export const Grid: GridComponent = Object.assign(GridBase, { Item: GridItem });

export default Grid;
