import React, { ButtonHTMLAttributes } from "react";
import { size } from "../types";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";
import TextAndIcon from "../helpers/textAndIcon";
import Tooltip, { TooltipProps } from "../helpers/tooltip";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof sharedBeerCSSProps>,
    sharedBeerCSSProps {
  icon?: string;
  size?: size;
  fab?: boolean;
  extendedFab?: boolean;
  variant?: "primary" | "transparent" | "link" | "chip" | "fab" | "extended-fab";
  responsive?: boolean;
  vertical?: boolean;
  tooltip?: React.ReactElement<TooltipProps, typeof Tooltip>;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    icon,
    size,
    fab,
    extendedFab,
    responsive,
    variant,
    vertical = false,
    tooltip,
    beerSize,
    direction,
    flexDirection,
    ...props
  },
  ref
) {
  const isExtendedFab = Boolean(extendedFab || variant === "extended-fab");
  const isFab = Boolean(fab || isExtendedFab || variant === "fab");
  const variantClass =
    variant && variant !== "fab" && variant !== "extended-fab" ? variant : undefined;

  const { beerClassName, restProps } = splitBeerProps({
    ...props,
    beerSize: beerSize ?? (isFab ? "extra" : size),
    direction: direction ?? flexDirection ?? (vertical ? "vertical" : undefined),
  });

  const classes =
    [
      responsive ? "responsive" : undefined,
      isExtendedFab ? "extend" : undefined,
      variantClass,
      beerClassName,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  if (isFab) {
    return (
      <button ref={ref} className={classes} {...restProps}>
        <i>{icon}</i>
        {isExtendedFab && <span>{children}</span>}
        {tooltip}
      </button>
    );
  }

  return (
    <button ref={ref} className={classes} {...restProps}>
      {tooltip}
      <TextAndIcon icon={icon}>{children}</TextAndIcon>
    </button>
  );
});
