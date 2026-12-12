import React, { HTMLAttributes, useState } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";
import { NavItemAnchor, type navItem } from "../NavItemLink";

export type { navItem };

export interface NavRailProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "onSelect" | keyof sharedBeerCSSProps>,
        Omit<sharedBeerCSSProps, "position"> {
    initialMenuOpen?: boolean;
    position?: "left" | "right";
    allowSizeChange?: boolean;
    selectedId?: string;
    bigButton?: navItem;
    items: navItem[];
    initialSelected?: string;
    autoUpdateSelected?: boolean;
    hideOnMobile?: boolean;
    center?: boolean;
    classNames?: string[];
    onSelect?: (id: string, item: navItem) => void;
    onChange?: (id: string, item: navItem) => void;
}

export interface NavProps extends NavRailProps {}

export const NavRail = ({
    children,
    initialMenuOpen = true,
    position = "left",
    allowSizeChange = true,
    bigButton,
    selectedId,
    initialSelected,
    autoUpdateSelected = true,
    hideOnMobile = true,
    items = [],
    classNames = [],
    center = false,
    onSelect,
    onChange,
    ...props
}: NavRailProps) => {
    const [menuOpen, setMenuOpen] = useState(initialMenuOpen);

    const [internalSelected, setInternalSelected] = useState<string>(
        initialSelected || (items.length > 0 ? items[0].id : "")
    );

    const activeId = selectedId !== undefined ? selectedId : internalSelected;

    const handleItemClick = (item: navItem) => {
        if (autoUpdateSelected) {
            setInternalSelected(item.id);
        }
        item.onClick?.(item);
        onSelect?.(item.id, item);
        onChange?.(item.id, item);
    };

    const { beerClassName, restProps } = splitBeerProps(props);

    const navClasses = [
        hideOnMobile ? "m l" : "",
        position,
        "scroll",
        menuOpen ? "max" : "",
        center ? "center-align" : "",
        beerClassName,
        ...classNames,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <nav className={navClasses} {...restProps}>
            {children}

            <header>
                {allowSizeChange && (
                    <button
                        type="button"
                        className="extra circle transparent"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <i>{menuOpen ? "menu_open" : "menu"}</i>
                    </button>
                )}
                {bigButton && (
                    <button
                        type="button"
                        className="extend square round"
                        onClick={() => handleItemClick(bigButton)}
                    >
                        {bigButton.icon && <i>{bigButton.icon}</i>}
                        {bigButton.text && <span>{bigButton.text}</span>}
                        {bigButton.badge}
                    </button>
                )}
            </header>

            {items.map((v) => {
                const isActive = activeId === v.id;
                return (
                    <NavItemAnchor
                        key={v.id}
                        item={v}
                        onActivate={handleItemClick}
                        className={isActive ? "active" : undefined}
                    >
                        {v.icon && <i>{v.icon}</i>}
                        {v.text && <div>{v.text}</div>}
                    </NavItemAnchor>
                );
            })}
        </nav>
    );
};

export default NavRail;
