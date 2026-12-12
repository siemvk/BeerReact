import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type BoxOwnProps<E extends React.ElementType = "div"> = sharedBeerCSSProps & {
    as?: E;
};

export type BoxProps<E extends React.ElementType = "div"> = BoxOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof BoxOwnProps<E>>;

type BoxComponent = <E extends React.ElementType = "div">(
    props: BoxProps<E>
) => React.ReactNode;

export const Box = React.forwardRef(function Box<E extends React.ElementType = "div">(
    { as, ...props }: BoxProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "div") as React.ElementType;
    const { beerClassName, restProps } = splitBeerProps(
        props as sharedBeerCSSProps & { className?: string }
    );

    return <Component ref={ref} className={beerClassName} {...restProps} />;
}) as BoxComponent;

export default Box;
