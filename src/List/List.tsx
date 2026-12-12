import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface ListProps
    extends Omit<React.HTMLAttributes<HTMLUListElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    border?: boolean;
}

export const List = ({ children, border = true, ...props }: ListProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        border,
    });

    const classes = ["list", beerClassName].filter(Boolean).join(" ");

    return (
        <ul className={classes} {...restProps}>
            {children}
        </ul>
    );
};

export default List;
