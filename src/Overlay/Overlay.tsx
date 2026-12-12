import React, { useEffect } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface OverlayProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    open?: boolean;
    onClose?: () => void;
}

export const Overlay = React.forwardRef<HTMLDivElement, OverlayProps>(function Overlay(
    { open = false, active, onClose, onClick, children, ...props },
    ref
) {
    const isOpen = open || Boolean(active);

    useEffect(() => {
        if (!isOpen || !onClose) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        active: isOpen,
    });

    const classes = ["overlay", beerClassName].filter(Boolean).join(" ");

    return (
        <div
            ref={ref}
            className={classes}
            onClick={(e) => {
                onClick?.(e);
                if (e.target === e.currentTarget) {
                    onClose?.();
                }
            }}
            {...restProps}
        >
            {children}
        </div>
    );
});

export default Overlay;
