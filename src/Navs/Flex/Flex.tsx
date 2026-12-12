import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

/**
 * @deprecated Use `<Box direction="row" | "column">` instead.
 */
export interface FlexProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    directions?: "row" | "column" | "horizontal" | "vertical";
}

/**
 * @deprecated Use `<Box direction="row" | "column">` instead.
 */
export const Flex = ({
    align = "left",
    directions = "row",
    direction,
    flexDirection,
    ...props
}: FlexProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        align,
        direction: direction ?? flexDirection ?? directions,
    });

    return <nav className={beerClassName} {...restProps} />;
};

export default Flex;
