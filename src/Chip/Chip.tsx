import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type ChipSize = "small" | "medium" | "large";

export type ChipOwnProps<E extends React.ElementType = "button"> = sharedBeerCSSProps & {
    as?: E;
    icon?: string;
    trailingIcon?: string;
    onTrailingIconClick?: React.MouseEventHandler<HTMLElement>;
    avatar?: React.ReactNode;
    size?: ChipSize;
    fill?: boolean;
    selected?: boolean;
};

export type ChipProps<E extends React.ElementType = "button"> = ChipOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof ChipOwnProps<E>>;

type ChipComponent = <E extends React.ElementType = "button">(
    props: ChipProps<E>
) => React.ReactNode;

export const Chip = React.forwardRef(function Chip<E extends React.ElementType = "button">(
    {
        as,
        icon,
        trailingIcon,
        onTrailingIconClick,
        avatar,
        size,
        fill,
        selected,
        active,
        beerSize,
        children,
        ...props
    }: ChipProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "button") as React.ElementType;
    const isSelected = Boolean(selected ?? active);
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? (size && size !== "small" ? size : undefined),
        active: isSelected,
        // M3 filter chip spec: selected state uses tonal secondary-container without outline border
        background: props.background ?? (isSelected ? "secondary-container" : undefined),
    } as sharedBeerCSSProps & { className?: string });

    const classes = ["chip", fill || isSelected ? "fill" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ");

    const extraButtonProps =
        Component === "button" && !("type" in restProps) ? { type: "button" as const } : {};

    return (
        <Component ref={ref} className={classes} {...extraButtonProps} {...restProps}>
            {avatar}
            {icon && <i>{icon}</i>}
            {children && <span>{children}</span>}
            {trailingIcon && (
                <i
                    onClick={
                        onTrailingIconClick
                            ? (e) => {
                                  e.stopPropagation();
                                  onTrailingIconClick(e);
                              }
                            : undefined
                    }
                >
                    {trailingIcon}
                </i>
            )}
        </Component>
    );
}) as ChipComponent;

export default Chip;
