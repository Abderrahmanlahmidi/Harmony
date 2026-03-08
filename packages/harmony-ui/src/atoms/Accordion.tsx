import React, { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";

export type AccordionItem = {
    value: string;
    title: string;
    content: React.ReactNode;
    description?: string;
    icon?: React.ReactNode;
    badge?: string;
    disabled?: boolean;
};

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
    items: AccordionItem[];
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[]) => void;
    type?: "single" | "multiple";
    collapsible?: boolean;
    variant?: "default" | "filled";
    size?: "sm" | "md" | "lg";
}

const toSafeId = (value: string) => value.toLowerCase().replace(/[^a-z0-9_-]/g, "-");

const buildInitialValue = (
    items: AccordionItem[],
    type: "single" | "multiple",
    preferred?: string | string[]
) => {
    const enabledItems = items.filter((item) => !item.disabled);

    if (type === "multiple") {
        if (Array.isArray(preferred)) {
            return preferred.filter((value) => enabledItems.some((item) => item.value === value));
        }
        if (preferred) {
            return enabledItems.some((item) => item.value === preferred) ? [preferred] : [];
        }
        return [];
    }

    if (typeof preferred === "string" && enabledItems.some((item) => item.value === preferred)) {
        return preferred;
    }

    return enabledItems[0]?.value ?? items[0]?.value ?? "";
};

export const Accordion: React.FC<AccordionProps> = ({
    items,
    value,
    defaultValue,
    onValueChange,
    type = "single",
    collapsible = true,
    variant = "default",
    size = "md",
    className,
    ...props
}) => {
    const baseId = useId();
    const fallbackValue = useMemo(
        () => buildInitialValue(items, type, defaultValue),
        [items, type, defaultValue]
    );

    const [internalValue, setInternalValue] = useState<string | string[]>(fallbackValue);

    useEffect(() => {
        if (value !== undefined) {
            return;
        }
        setInternalValue(fallbackValue);
    }, [value, fallbackValue]);

    if (items.length === 0) {
        return null;
    }

    const currentValue = value ?? internalValue;
    const activeValues = type === "multiple"
        ? Array.isArray(currentValue)
            ? currentValue
            : currentValue
                ? [currentValue]
                : []
        : typeof currentValue === "string"
            ? [currentValue]
            : Array.isArray(currentValue)
                ? currentValue.slice(0, 1)
                : [];

    const sizeClasses = {
        sm: "px-4 py-3 text-sm",
        md: "px-5 py-4 text-base",
        lg: "px-6 py-5 text-lg",
    };

    const handleToggle = (item: AccordionItem) => {
        if (item.disabled) {
            return;
        }

        if (type === "multiple") {
            const nextValues = activeValues.includes(item.value)
                ? activeValues.filter((valueItem) => valueItem !== item.value)
                : [...activeValues, item.value];

            if (value === undefined) {
                setInternalValue(nextValues);
            }

            onValueChange?.(nextValues);
            return;
        }

        const isOpen = activeValues.includes(item.value);
        const nextValue = isOpen ? (collapsible ? "" : item.value) : item.value;

        if (value === undefined) {
            setInternalValue(nextValue);
        }

        onValueChange?.(nextValue);
    };

    return (
        <div className={cn("space-y-3", className)} {...props}>
            {items.map((item) => {
                const isOpen = activeValues.includes(item.value);
                const itemId = `${baseId}-item-${toSafeId(item.value)}`;
                const panelId = `${baseId}-panel-${toSafeId(item.value)}`;

                return (
                    <div
                        key={item.value}
                        className={cn(
                            "rounded-2xl border border-neutral-200 overflow-hidden",
                            variant === "filled" ? "bg-neutral-100" : "bg-neutral-50",
                            item.disabled && "opacity-60"
                        )}
                    >
                        <button
                            id={itemId}
                            type="button"
                            aria-controls={panelId}
                            aria-expanded={isOpen}
                            disabled={item.disabled}
                            onClick={() => handleToggle(item)}
                            className={cn(
                                "w-full flex items-center justify-between gap-4 text-left font-semibold text-neutral-900 transition-colors",
                                sizeClasses[size],
                                item.disabled
                                    ? "cursor-not-allowed"
                                    : "hover:bg-neutral-100/70"
                            )}
                        >
                            <span className="flex items-start gap-3">
                                {item.icon && (
                                    <span className="mt-0.5 text-primary">{item.icon}</span>
                                )}
                                <span className="flex flex-col gap-1">
                                    <span className="flex items-center gap-2">
                                        {item.title}
                                        {item.badge && (
                                            <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
                                                {item.badge}
                                            </span>
                                        )}
                                    </span>
                                    {item.description && (
                                        <span className="text-sm text-neutral-500 font-medium">
                                            {item.description}
                                        </span>
                                    )}
                                </span>
                            </span>
                            <ChevronDown
                                className={cn(
                                    "h-4 w-4 text-neutral-500 transition-transform",
                                    isOpen && "rotate-180"
                                )}
                            />
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={itemId}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="border-t border-neutral-200 px-5 py-4 text-sm text-neutral-600">
                                        {item.content}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
};

Accordion.displayName = "Accordion";
