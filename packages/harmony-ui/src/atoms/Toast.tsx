import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "../utils/cn";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
    id: number;
    message: string;
    type: ToastType;
    duration: number;
}

interface ToastContextType {
    toast: {
        success: (msg: string, duration?: number) => void;
        error: (msg: string, duration?: number) => void;
        warning: (msg: string, duration?: number) => void;
        info: (msg: string, duration?: number) => void;
    };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const icons = {
    error: <AlertCircle className="h-5 w-5 text-danger" />,
    success: <CheckCircle2 className="h-5 w-5 text-success" />,
    warning: <AlertTriangle className="h-5 w-5 text-warning" />,
    info: <Info className="h-5 w-5 text-info" />,
};

const styles = {
    error: "border-danger/20",
    success: "border-success/20",
    warning: "border-warning/20",
    info: "border-info/20",
};

const accents = {
    error: "bg-danger",
    success: "bg-success",
    warning: "bg-warning",
    info: "bg-info",
};

const iconShell = {
    error: "bg-danger/10",
    success: "bg-success/10",
    warning: "bg-warning/10",
    info: "bg-info/10",
};

const ToastMessage: React.FC<{ message: string; type: ToastType; duration: number; onDismiss: () => void }> = ({
    message,
    type,
    duration,
    onDismiss,
}) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 16, scale: 0.98, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -12, scale: 0.98, filter: "blur(6px)" }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className={cn(
            "relative overflow-hidden rounded-2xl border bg-neutral-50/95 backdrop-blur-sm shadow-xl min-w-[320px] max-w-[420px]",
            styles[type]
        )}
    >
        <div className="flex items-start gap-3 px-4 py-3">
            <div className={cn("mt-0.5 h-9 w-9 rounded-xl flex items-center justify-center", iconShell[type])}>
                {icons[type]}
            </div>
            <div className="flex-1">
                <div className="text-sm font-semibold text-neutral-900">
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                </div>
                <div className="text-sm text-neutral-600 leading-relaxed">{message}</div>
            </div>
            <button
                onClick={onDismiss}
                className="text-neutral-400 hover:text-neutral-900 transition-colors p-1 rounded-lg hover:bg-neutral-200/60"
                aria-label="Dismiss toast"
            >
                <X className="h-4 w-4" />
            </button>
        </div>

        {duration !== Infinity && duration > 0 && (
            <motion.span
                className={cn("absolute bottom-0 left-0 h-1", accents[type])}
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: duration / 1000, ease: EASE_OUT }}
            />
        )}
    </motion.div>
);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const removeToast = useCallback((id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback((message: string, type: ToastType = "info", duration = 4000) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type, duration }]);

        if (duration !== Infinity) {
            setTimeout(() => removeToast(id), duration);
        }
    }, [removeToast]);

    const toast = {
        success: (msg: string, duration?: number) => showToast(msg, "success", duration),
        error: (msg: string, duration?: number) => showToast(msg, "error", duration),
        warning: (msg: string, duration?: number) => showToast(msg, "warning", duration),
        info: (msg: string, duration?: number) => showToast(msg, "info", duration),
    };

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="fixed top-24 right-6 z-[9999] w-96 space-y-3 pointer-events-none">
                <div className="flex flex-col items-end pointer-events-auto">
                    <AnimatePresence mode="popLayout">
                        {toasts.map((t) => (
                            <ToastMessage
                                key={t.id}
                                message={t.message}
                                type={t.type}
                                duration={t.duration}
                                onDismiss={() => removeToast(t.id)}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be used within ToastProvider");
    return context;
};
