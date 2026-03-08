import React, { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../utils/cn";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
    content: React.ReactNode;
    children: React.ReactElement<any>;
    placement?: TooltipPlacement;
    delay?: number;
    closeDelay?: number;
    offset?: number;
    variant?: "dark" | "light";
    size?: "sm" | "md" | "lg";
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    withArrow?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

const placementClasses: Record<TooltipPlacement, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2",
    bottom: "top-full left-1/2 -translate-x-1/2",
    left: "right-full top-1/2 -translate-y-1/2",
    right: "left-full top-1/2 -translate-y-1/2",
};

const arrowClasses: Record<TooltipPlacement, string> = {
    top: "-bottom-1 left-1/2 -translate-x-1/2",
    bottom: "-top-1 left-1/2 -translate-x-1/2",
    left: "-right-1 top-1/2 -translate-y-1/2",
    right: "-left-1 top-1/2 -translate-y-1/2",
};

const motionOffsets: Record<TooltipPlacement, { x?: number; y?: number }> = {
    top: { y: 6 },
    bottom: { y: -6 },
    left: { x: 6 },
    right: { x: -6 },
};

export const Tooltip: React.FC<TooltipProps> = ({
    content,
    children,
    placement = "top",
    delay = 0,
    closeDelay = 0,
    offset = 8,
    variant = "dark",
    size = "md",
    open,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    withArrow = true,
    className,
    style,
}) => {
    const tooltipId = useId();
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const [timeoutId, setTimeoutId] = useState<number | undefined>(undefined);

    useEffect(() => () => {
        if (timeoutId) {
            window.clearTimeout(timeoutId);
        }
    }, [timeoutId]);

    const isOpen = open ?? internalOpen;

    const setOpen = (next: boolean) => {
        if (open === undefined) {
            setInternalOpen(next);
        }
        onOpenChange?.(next);
    };

    const clearTimer = () => {
        if (timeoutId) {
            window.clearTimeout(timeoutId);
            setTimeoutId(undefined);
        }
    };

    const scheduleOpen = () => {
        if (disabled) return;
        clearTimer();
        if (delay > 0) {
            const id = window.setTimeout(() => setOpen(true), delay);
            setTimeoutId(id);
        } else {
            setOpen(true);
        }
    };

    const scheduleClose = () => {
        clearTimer();
        if (closeDelay > 0) {
            const id = window.setTimeout(() => setOpen(false), closeDelay);
            setTimeoutId(id);
        } else {
            setOpen(false);
        }
    };

    const triggerProps = {
        onMouseEnter: (event: React.MouseEvent) => {
            children.props.onMouseEnter?.(event);
            scheduleOpen();
        },
        onMouseLeave: (event: React.MouseEvent) => {
            children.props.onMouseLeave?.(event);
            scheduleClose();
        },
        onFocus: (event: React.FocusEvent) => {
            children.props.onFocus?.(event);
            scheduleOpen();
        },
        onBlur: (event: React.FocusEvent) => {
            children.props.onBlur?.(event);
            scheduleClose();
        },
        onKeyDown: (event: React.KeyboardEvent) => {
            children.props.onKeyDown?.(event);
            if (event.key === "Escape") {
                scheduleClose();
            }
        },
        "aria-describedby": isOpen ? tooltipId : undefined,
    };

    const contentClass = cn(
        "absolute z-[60] max-w-xs rounded-xl text-center shadow-lg",
        placementClasses[placement],
        variant === "dark"
            ? "bg-neutral-900 text-neutral-50"
            : "bg-neutral-50 text-neutral-900 border border-neutral-200",
        size === "sm" && "text-xs px-2.5 py-1.5",
        size === "md" && "text-sm px-3 py-2",
        size === "lg" && "text-base px-4 py-2.5"
    );

    const offsetStyle = useMemo(() => {
        if (placement === "top") return { marginBottom: offset };
        if (placement === "bottom") return { marginTop: offset };
        if (placement === "left") return { marginRight: offset };
        return { marginLeft: offset };
    }, [placement, offset]);

    return (
        <span className="relative inline-flex">
            {React.cloneElement(children, triggerProps)}

            <AnimatePresence>
                {isOpen && !disabled && (
                    <motion.div
                        role="tooltip"
                        id={tooltipId}
                        initial={{ opacity: 0, scale: 0.96, ...motionOffsets[placement] }}
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, ...motionOffsets[placement] }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={cn(contentClass, className)}
                        style={{ ...offsetStyle, ...style }}
                    >
                        {content}
                        {withArrow && (
                            <span
                                className={cn(
                                    "absolute h-2 w-2 rotate-45",
                                    arrowClasses[placement],
                                    variant === "dark"
                                        ? "bg-neutral-900"
                                        : "bg-neutral-50 border border-neutral-200"
                                )}
                            />
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </span>
    );
};

Tooltip.displayName = "Tooltip";
