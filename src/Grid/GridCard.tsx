import React from "react";
import { Card, type CardProps } from "../card/card";
import { type GridSpan } from "../beerSharedProps";
import { GridItem } from "./Grid";

export interface GridCardProps extends CardProps {
    s?: GridSpan;
    m?: GridSpan;
    l?: GridSpan;
    wrapperClassName?: string;
}

export const GridCard = React.forwardRef<HTMLElement, GridCardProps>(function GridCard(
    { s, m, l, wrapperClassName, ...cardProps },
    ref
) {
    return (
        <GridItem s={s} m={m} l={l} className={wrapperClassName}>
            <Card ref={ref} {...cardProps} />
        </GridItem>
    );
});

export default GridCard;
