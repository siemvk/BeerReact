import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface FieldsetProps
    extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    legend?: string;
}

export const Fieldset = React.forwardRef<HTMLFieldSetElement, FieldsetProps>(function Fieldset(
    { legend, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps(props);

    return (
        <fieldset ref={ref} className={beerClassName} {...restProps}>
            <legend>{legend}</legend>
            <nav className="vertical">{children}</nav>
        </fieldset>
    );
});

export default Fieldset;
