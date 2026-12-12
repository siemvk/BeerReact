import React, { type HTMLAttributes } from "react";
import { Flex } from "../Navs/Flex/Flex";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

/**
 * @deprecated Just make your own with a Card, a nav and a `StyledIcon` component.
 */
export interface IconCardProps
    extends Omit<HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    icon: string;
    text: string;
}

/**
 * @deprecated Just make your own with a Card, a nav and a `StyledIcon` component.
 */
export function IconCard({
    icon,
    text,
    ...props
}: IconCardProps) {
    const { beerClassName, restProps } = splitBeerProps(props);
    const classes = ["no-padding", "border", "center-align", beerClassName]
        .filter(Boolean)
        .join(" ");

    return (
        <article className={classes} {...restProps}>
            <div className="padding">
                <Flex align="center" className="primary-container small-padding min square">
                    <i className="extra fill">{icon}</i>
                </Flex>

                <h3>{text}</h3>
            </div>
        </article>
    );
}

export default IconCard;
