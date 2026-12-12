import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface TableProps
    extends Omit<React.TableHTMLAttributes<HTMLTableElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    stripes?: boolean;
    scrollable?: boolean;
    maxHeight?: number | string;
    stickyHeader?: boolean;
    scrollWrapperProps?: React.HTMLAttributes<HTMLDivElement>;
}

function applyStickyThead(children: React.ReactNode): React.ReactNode {
    return React.Children.map(children, (child) => {
        if (!React.isValidElement<{ className?: string; children?: React.ReactNode }>(child)) {
            return child;
        }
        if (child.type === React.Fragment) {
            return React.cloneElement(child, undefined, applyStickyThead(child.props.children));
        }
        if (child.type === "thead") {
            const existing = child.props.className?.split(/\s+/).filter(Boolean) ?? [];
            const nextClass = existing.includes("fixed")
                ? child.props.className
                : ["fixed", ...existing].join(" ");
            return React.cloneElement(child, { className: nextClass });
        }
        return child;
    });
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(function Table(
    {
        stripes,
        scrollable,
        maxHeight,
        stickyHeader = false,
        scrollWrapperProps,
        border,
        background,
        children,
        ...props
    },
    ref
) {
    const isScrollable = Boolean(scrollable || maxHeight !== undefined);
    const resolvedBackground = background ?? (isScrollable ? "surface" : undefined);

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        background: resolvedBackground,
        border: border ? true : undefined,
    });

    const classes = [stripes ? "stripes" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ") || undefined;

    const resolvedChildren = stickyHeader ? applyStickyThead(children) : children;

    const tableElement = (
        <table ref={ref} className={classes} {...restProps}>
            {resolvedChildren}
        </table>
    );

    if (isScrollable) {
        const wrapperClass = ["scroll", scrollWrapperProps?.className]
            .filter(Boolean)
            .join(" ");
        const resolvedMaxHeight =
            typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
        const wrapperStyle: React.CSSProperties | undefined =
            resolvedMaxHeight !== undefined || scrollWrapperProps?.style
                ? {
                      ...scrollWrapperProps?.style,
                      ...(resolvedMaxHeight !== undefined ? { maxHeight: resolvedMaxHeight } : {}),
                  }
                : undefined;

        return (
            <div {...scrollWrapperProps} className={wrapperClass} style={wrapperStyle}>
                {tableElement}
            </div>
        );
    }

    return tableElement;
});

export default Table;
