import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface ToolbarProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
    sharedBeerCSSProps {
    fill?: boolean;
    vertical?: boolean;
    max?: boolean;
}

export interface ToolbarItemProps
    extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof sharedBeerCSSProps>,
    sharedBeerCSSProps {
    icon?: string;
    badge?: React.ReactNode;
}

export const ToolbarItem = React.forwardRef<HTMLAnchorElement, ToolbarItemProps>(
    function ToolbarItem({ icon, badge, href, onClick, onKeyDown, children, ...props }, ref) {
        const { beerClassName, restProps } = splitBeerProps(props);
        const isLink = Boolean(href);

        return (
            <a
                ref={ref}
                href={href}
                role={isLink ? undefined : "button"}
                tabIndex={isLink ? undefined : 0}
                className={beerClassName}
                onClick={onClick}
                onKeyDown={(e) => {
                    onKeyDown?.(e);
                    if (!isLink && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        onClick?.(e as unknown as React.MouseEvent<HTMLAnchorElement>);
                    }
                }}
                {...restProps}
            >
                {icon && <i>{icon}</i>}
                {children && <div>{children}</div>}
                {badge}
            </a>
        );
    }
);

const ToolbarBase = React.forwardRef<HTMLElement, ToolbarProps>(function Toolbar(
    { fill, vertical, max, direction, flexDirection, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        direction: direction ?? flexDirection ?? (vertical ? "vertical" : undefined),
        padding: undefined // Padding maakt de component kapot!
    });

    const classes = [
        "toolbar",
        fill ? "fill" : undefined,
        max ? "max" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <nav ref={ref} className={classes} {...restProps}>
            {children}
        </nav>
    );
});

type ToolbarComponent = typeof ToolbarBase & {
    Item: typeof ToolbarItem;
};

export const Toolbar: ToolbarComponent = Object.assign(ToolbarBase, {
    Item: ToolbarItem,
});

export interface ButtonGroupProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
    sharedBeerCSSProps {
    connected?: boolean;
}

export const ButtonGroup = React.forwardRef<HTMLElement, ButtonGroupProps>(function ButtonGroup(
    { connected = false, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps(props);

    const classes = [
        "group",
        connected ? "connected" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <nav ref={ref} className={classes} {...restProps}>
            {children}
        </nav>
    );
});

export default Toolbar;
