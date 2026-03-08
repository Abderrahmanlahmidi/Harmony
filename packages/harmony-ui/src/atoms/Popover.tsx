import React, { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../utils/cn";

export type PopoverPlacement = "top" | "bottom" | "left" | "right";

export interface PopoverProps {
    content: React.ReactNode;
    children: React.ReactElement<any>;
    placement?: PopoverPlacement;
    offset?: number;
    variant?: "light" | "dark";
    size?: "sm" | "md" | "lg";
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    closeOnOutsideClick?: boolean;
    closeOnEscape?: boolean;
    withArrow?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

const placementClasses: Record<PopoverPlacement, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2",
    bottom: "top-full left-1/2 -translate-x-1/2",
    left: "right-full top-1/2 -translate-y-1/2",
    right: "left-full top-1/2 -translate-y-1/2",
};

const arrowClasses: Record<PopoverPlacement, string> = {
    top: "-bottom-1 left-1/2 -translate-x-1/2",
    bottom: "-top-1 left-1/2 -translate-x-1/2",
    left: "-right-1 top-1/2 -translate-y-1/2",
    right: "-left-1 top-1/2 -translate-y-1/2",
};

const motionOffsets: Record<PopoverPlacement, { x?: number; y?: number }> = {
    top: { y: 8 },
    bottom: { y: -8 },
    left: { x: 8 },
    right: { x: -8 },
};

export const Popover: React.FC<PopoverProps> = ({
    content,
    children,
    placement = "bottom",
    offset = 10,
    variant = "light",
    size = "md",
    open,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    closeOnOutsideClick = true,
    closeOnEscape = true,
    withArrow = true,
    className,
    style,
}) => {
    const popoverId = useId();
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open ?? internalOpen;

    useEffect(() => {
        if (!closeOnEscape || !isOpen) return;

        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [closeOnEscape, isOpen]);

    const setOpen = (next: boolean) => {
        if (open === undefined) {
            setInternalOpen(next);
        }
        onOpenChange?.(next);
    };

    const handleToggle = () => {
        if (disabled) return;
        setOpen(!isOpen);
    };

    const contentClass = cn(
        "absolute z-[60] rounded-2xl shadow-xl",
        placementClasses[placement],
        variant === "dark"
            ? "bg-neutral-900 text-neutral-50"
            : "bg-neutral-50 text-neutral-900 border border-neutral-200",
        size === "sm" && "text-xs px-3 py-2",
        size === "md" && "text-sm px-4 py-3",
        size === "lg" && "text-base px-5 py-4"
    );

    const offsetStyle = useMemo(() => {
        if (placement === "top") return { marginBottom: offset };
        if (placement === "bottom") return { marginTop: offset };
        if (placement === "left") return { marginRight: offset };
        return { marginLeft: offset };
    }, [placement, offset]);

    return (
        <span className="relative inline-flex">
            {React.cloneElement(children, {
                onClick: (event: React.MouseEvent) => {
                    children.props.onClick?.(event);
                    handleToggle();
                },
                "aria-expanded": isOpen,
                "aria-haspopup": "dialog",
                "aria-controls": popoverId,
            })}

            <AnimatePresence>
                {isOpen && !disabled && (
                    <>
                        {closeOnOutsideClick && (
                            <div
                                className="fixed inset-0 z-[9999]]"
                                onClick={() => setOpen(false)}
                            />
                        )}
                        <motion.div
                            role="dialog"
                            id={popoverId}
                            initial={{ opacity: 0, scale: 0.96, ...motionOffsets[placement] }}
                            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, ...motionOffsets[placement] }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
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
                    </>
                )}
            </AnimatePresence>
        </span>
    );
};

Popover.displayName = "Popover";
