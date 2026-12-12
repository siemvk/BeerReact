import React, { HTMLAttributes } from "react";
import { size } from "../types";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface CardProps
    extends Omit<HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    size?: size;
}

export const Card = React.forwardRef<HTMLElement, CardProps>(function Card(
    { children, size, elevate = "no", beerSize, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
        elevate,
    });

    return (
        <article ref={ref} className={beerClassName} {...restProps}>
            {children}
        </article>
    );
});
