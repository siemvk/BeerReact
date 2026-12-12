import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type DialogPosition = "left" | "right" | "top" | "bottom";
export type DialogSize = "small" | "medium" | "large";

export interface DialogData extends Omit<sharedBeerCSSProps, "position"> {
    id?: string;
    content: ReactNode;
    position?: DialogPosition;
    size?: DialogSize;
    max?: boolean;
    className?: string;
    popover?: "" | "auto" | "manual";
    onClose?: () => void;
}

interface InternalDialogEntry extends DialogData {
    id: string;
}

export interface DialogContextType {
    pushDialog: (dialog: DialogData) => string;
    closeDialog: (idOrEvent?: string | unknown) => void;
    closeAllDialogs: () => void;
}

export const DialogContext = createContext<DialogContextType>({
    pushDialog: () => "",
    closeDialog: () => {},
    closeAllDialogs: () => {},
});

export const useDialog = () => useContext(DialogContext);

let dialogCounter = 0;

export interface DialogProps
    extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, keyof sharedBeerCSSProps>,
        Omit<sharedBeerCSSProps, "position"> {
    open?: boolean;
    onClose?: () => void;
    position?: DialogPosition;
    size?: DialogSize;
    max?: boolean;
    popover?: "" | "auto" | "manual";
}

export const Dialog = React.forwardRef<HTMLDialogElement, DialogProps>(function Dialog(
    {
        open = false,
        onClose,
        position,
        size,
        max = false,
        popover = "auto",
        beerSize,
        children,
        onToggle,
        ...props
    },
    ref
) {
    const internalRef = useRef<HTMLDialogElement>(null);
    const mergedRef = (node: HTMLDialogElement | null) => {
        internalRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
    };

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        position,
        beerSize: beerSize ?? size,
    });

    const classes = [max ? "max" : undefined, beerClassName].filter(Boolean).join(" ") || undefined;

    useEffect(() => {
        const el = internalRef.current;
        if (!el) return;
        try {
            const isPopoverOpen = el.matches?.(":popover-open");
            if (open && !isPopoverOpen && typeof el.showPopover === "function") {
                el.showPopover();
            } else if (!open && isPopoverOpen && typeof el.hidePopover === "function") {
                el.hidePopover();
            }
        } catch {
            // Fallback handled via CSS `.active` class if Popover API is unavailable
        }
    }, [open]);

    return (
        <dialog
            ref={mergedRef}
            popover={popover}
            className={[open ? "active" : undefined, classes].filter(Boolean).join(" ") || undefined}
            onToggle={(e) => {
                onToggle?.(e);
                const newState = (e as unknown as { newState?: string }).newState;
                if (newState === "closed" && open) {
                    onClose?.();
                }
            }}
            {...restProps}
        >
            {children}
        </dialog>
    );
});

const StackedDialogItem = ({
    entry,
    onDismiss,
}: {
    entry: InternalDialogEntry;
    onDismiss: (id: string) => void;
}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const el = dialogRef.current;
        if (!el) return;
        const raf = requestAnimationFrame(() => {
            try {
                if (typeof el.showPopover === "function" && !el.matches?.(":popover-open")) {
                    el.showPopover();
                }
            } catch {
                // Ignore if popover is not supported or already open
            }
        });
        return () => cancelAnimationFrame(raf);
    }, []);

    const {
        id,
        content,
        position,
        size,
        max,
        popover = "auto",
        onClose,
        beerSize,
        ...beerAndClassProps
    } = entry;

    const { beerClassName } = splitBeerProps({
        ...beerAndClassProps,
        position,
        beerSize: beerSize ?? size,
    });

    const classes = [max ? "max" : undefined, beerClassName].filter(Boolean).join(" ") || undefined;

    return (
        <dialog
            ref={dialogRef}
            id={id}
            popover={popover}
            className={classes}
            onToggle={(e) => {
                const newState = (e as unknown as { newState?: string }).newState;
                if (newState === "closed") {
                    onClose?.();
                    onDismiss(id);
                }
            }}
        >
            {content}
        </dialog>
    );
};

export const DialogProvider = ({ children }: { children: ReactNode }) => {
    const [dialogs, setDialogs] = useState<InternalDialogEntry[]>([]);

    const dismissDialog = useCallback((id: string) => {
        setDialogs((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const closeDialog = useCallback((idOrEvent?: string | unknown) => {
        const id = typeof idOrEvent === "string" ? idOrEvent : undefined;
        setDialogs((prev) => {
            if (prev.length === 0) return prev;
            const target = id ? prev.find((d) => d.id === id) : prev[prev.length - 1];
            if (!target) return prev;
            const el = document.getElementById(target.id) as HTMLDialogElement | null;
            try {
                if (el && typeof el.hidePopover === "function" && el.matches?.(":popover-open")) {
                    el.hidePopover();
                }
            } catch {
                // Ignore
            }
            target.onClose?.();
            return prev.filter((d) => d.id !== target.id);
        });
    }, []);

    const closeAllDialogs = useCallback(() => {
        setDialogs((prev) => {
            for (const d of prev) {
                const el = document.getElementById(d.id) as HTMLDialogElement | null;
                try {
                    if (el && typeof el.hidePopover === "function" && el.matches?.(":popover-open")) {
                        el.hidePopover();
                    }
                } catch {
                    // Ignore
                }
                d.onClose?.();
            }
            return [];
        });
    }, []);

    const pushDialog = useCallback((dialogData: DialogData) => {
        const id = dialogData.id ?? `beer-dialog-${++dialogCounter}`;
        setDialogs((prev) => {
            const withoutSameId = prev.filter((d) => d.id !== id);
            return [...withoutSameId, { ...dialogData, id }];
        });
        return id;
    }, []);

    return (
        <DialogContext.Provider value={{ pushDialog, closeDialog, closeAllDialogs }}>
            {children}
            {dialogs.map((entry) => (
                <StackedDialogItem key={entry.id} entry={entry} onDismiss={dismissDialog} />
            ))}
        </DialogContext.Provider>
    );
};
