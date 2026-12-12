import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";
import TextAndIcon from "../helpers/textAndIcon";

export type ToastType = "" | "error" | "primary" | "secondary" | "tertiary";

export interface ToastData {
    text: string;
    type?: ToastType;
    icon?: string;
    position?: "top" | "bottom";
    duration?: number;
    action?: {
        label: string;
        onClick: React.MouseEventHandler<HTMLElement>;
    };
}

export interface ToastItem extends ToastData {
    id: string;
}

export interface ToastContextType {
    toasts: ToastItem[];
    addToast: (toast: ToastData) => string;
    dismissToast: (id: string) => void;
    clearToasts: () => void;
}

export const ToastContext = createContext<ToastContextType>({
    toasts: [],
    addToast: () => "",
    dismissToast: () => {},
    clearToasts: () => {},
});

export const useToast = () => useContext(ToastContext);

let toastCounter = 0;

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

    const dismissToast = useCallback((id: string) => {
        const timer = timersRef.current.get(id);
        if (timer) {
            clearTimeout(timer);
            timersRef.current.delete(id);
        }
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const clearToasts = useCallback(() => {
        for (const timer of timersRef.current.values()) {
            clearTimeout(timer);
        }
        timersRef.current.clear();
        setToasts([]);
    }, []);

    const addToast = useCallback(
        (toast: ToastData) => {
            const id = `beer-toast-${++toastCounter}`;
            const duration = toast.duration ?? 4000;
            setToasts((prev) => [...prev, { ...toast, id }]);

            if (duration > 0) {
                const timer = setTimeout(() => {
                    dismissToast(id);
                }, duration);
                timersRef.current.set(id, timer);
            }
            return id;
        },
        [dismissToast]
    );

    useEffect(() => {
        return () => {
            for (const timer of timersRef.current.values()) {
                clearTimeout(timer);
            }
            timersRef.current.clear();
        };
    }, []);

    const bottomToasts = toasts.filter((t) => t.position !== "top");
    const topToasts = toasts.filter((t) => t.position === "top");

    const renderToast = (toast: ToastItem, stackIndex: number, isTop: boolean) => {
        const offsetPx = stackIndex * 64;
        const offsetStyle: React.CSSProperties | undefined =
            stackIndex > 0
                ? isTop
                    ? { marginTop: `${offsetPx}px` }
                    : { marginBottom: `${offsetPx}px` }
                : undefined;

        return (
            <div
                key={toast.id}
                id={toast.id}
                style={offsetStyle}
                className={["snackbar", "active", toast.position === "top" ? "top" : undefined, toast.type || undefined]
                    .filter(Boolean)
                    .join(" ")}
                onClick={() => dismissToast(toast.id)}
            >
                <div className="max">
                    <TextAndIcon icon={toast.icon}>{toast.text}</TextAndIcon>
                </div>
                {toast.action && (
                    <a
                        role="button"
                        tabIndex={0}
                        className="inverse-primary-text"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toast.action?.onClick(e);
                            dismissToast(toast.id);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                toast.action?.onClick(e as unknown as React.MouseEvent<HTMLElement>);
                                dismissToast(toast.id);
                            }
                        }}
                    >
                        {toast.action.label}
                    </a>
                )}
            </div>
        );
    };

    return (
        <ToastContext.Provider value={{ toasts, addToast, dismissToast, clearToasts }}>
            {children}
            <div className="toast-container">
                {bottomToasts.map((toast, idx) => renderToast(toast, bottomToasts.length - 1 - idx, false))}
                {topToasts.map((toast, idx) => renderToast(toast, topToasts.length - 1 - idx, true))}
            </div>
        </ToastContext.Provider>
    );
};
