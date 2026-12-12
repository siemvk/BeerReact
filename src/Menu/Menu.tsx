import React, { createContext, useContext, useEffect, useRef } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";
import TextAndIcon from "../helpers/textAndIcon";

export type MenuPosition = "left" | "right" | "top" | "bottom";

const MenuContext = createContext<{ onItemSelect?: () => void }>({});

export interface MenuProps
    extends Omit<React.HTMLAttributes<HTMLMenuElement>, keyof sharedBeerCSSProps>,
        Omit<sharedBeerCSSProps, "position"> {
    docked?: boolean;
    fullscreen?: boolean;
    open?: boolean;
    noWrap?: boolean;
    position?: MenuPosition;
    anchor?: React.ReactNode;
    onClose?: () => void;
    closeOnSelect?: boolean;
}

export interface MenuItemProps
    extends Omit<React.LiHTMLAttributes<HTMLLIElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    icon?: string;
    selected?: boolean;
}

export const MenuItem = React.forwardRef<HTMLLIElement, MenuItemProps>(function MenuItem(
    { icon, selected, active, onClick, children, ...props },
    ref
) {
    const { onItemSelect } = useContext(MenuContext);
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        active: active ?? selected,
    });

    return (
        <li
            ref={ref}
            className={beerClassName}
            onClick={(e) => {
                onClick?.(e);
                onItemSelect?.();
            }}
            {...restProps}
        >
            <TextAndIcon icon={icon}>{children}</TextAndIcon>
        </li>
    );
});

export const MenuDivider = (props: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li {...props}>
        <hr />
    </li>
);

const MenuBase = React.forwardRef<HTMLMenuElement, MenuProps>(function Menu(
    {
        docked,
        fullscreen,
        open,
        noWrap,
        position,
        anchor,
        onClose,
        closeOnSelect = true,
        active,
        wrap,
        children,
        ...props
    },
    ref
) {
    const containerRef = useRef<HTMLDivElement>(null);
    const internalMenuRef = useRef<HTMLMenuElement>(null);
    const isOpen = Boolean(open ?? active);

    const setMenuRef = (node: HTMLMenuElement | null) => {
        internalMenuRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
    };

    useEffect(() => {
        if (!isOpen || !onClose) return;

        const handlePointerDown = (e: MouseEvent) => {
            const root = anchor ? containerRef.current : internalMenuRef.current;
            if (root && !root.contains(e.target as Node)) {
                onClose();
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose, anchor]);

    if (fullscreen && docked) {
        return <p>Invalid menu: fullscreen and docked cannot be combined.</p>;
    }

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        position,
        active: isOpen,
        wrap: wrap ?? (noWrap ? false : undefined),
    });

    const classes = [
        fullscreen ? "max" : docked ? "min" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    const menuElement = (
        <MenuContext.Provider
            value={{
                onItemSelect: closeOnSelect && onClose ? onClose : undefined,
            }}
        >
            <menu ref={setMenuRef} className={classes} {...restProps}>
                {children}
            </menu>
        </MenuContext.Provider>
    );

    if (anchor) {
        return (
            <div ref={containerRef} style={{ position: "relative", display: "inline-block" }}>
                {anchor}
                {menuElement}
            </div>
        );
    }

    return menuElement;
});

type MenuComponent = typeof MenuBase & {
    Item: typeof MenuItem;
    Divider: typeof MenuDivider;
};

export const Menu: MenuComponent = Object.assign(MenuBase, {
    Item: MenuItem,
    Divider: MenuDivider,
});

export default Menu;
