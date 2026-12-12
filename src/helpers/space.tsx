import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type SpaceSize = boolean | "no" | "tiny" | "small" | "medium" | "large" | "extra";

export interface SpaceProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps | "size">,
        Omit<sharedBeerCSSProps, "space"> {
    size?: SpaceSize;
    space?: sharedBeerCSSProps["space"];
}

export const Space = ({ size = true, space, ...props }: SpaceProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        space: space ?? size,
    });

    return <div className={beerClassName} {...restProps} />;
};

export default Space;
