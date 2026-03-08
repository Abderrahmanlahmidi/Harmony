import React, { useEffect, useMemo, useState, useId } from "react";
import { cn } from "../utils/cn";

export type TabItem = {
    value: string;
    label: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
    badge?: string;
    disabled?: boolean;
};

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    variant?: "pill" | "underline";
    size?: "sm" | "md" | "lg";
    orientation?: "horizontal" | "vertical";
    fullWidth?: boolean;
}

const getFallbackValue = (items: TabItem[], preferred?: string) => {
    if (preferred) {
        const preferredItem = items.find((item) => item.value === preferred && !item.disabled);
        if (preferredItem) {
            return preferredItem.value;
        }
    }

    const firstEnabled = items.find((item) => !item.disabled);
    return firstEnabled?.value ?? items[0]?.value ?? "";
};

const toSafeId = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9_-]/g, "-");

export const Tabs: React.FC<TabsProps> = ({
    items,
    value,
    defaultValue,
    onValueChange,
    variant = "pill",
    size = "md",
    orientation = "horizontal",
    fullWidth = false,
    className,
    ...props
}) => {
    const baseId = useId();
    const fallbackValue = useMemo(
        () => getFallbackValue(items, defaultValue),
        [items, defaultValue]
    );

    const [internalValue, setInternalValue] = useState(fallbackValue);

    useEffect(() => {
        if (value !== undefined) {
            return;
        }

        if (!items.some((item) => item.value === internalValue && !item.disabled)) {
            setInternalValue(fallbackValue);
        }
    }, [value, items, internalValue, fallbackValue]);

    if (items.length === 0) {
        return null;
    }

    const currentValue = value ?? internalValue ?? fallbackValue;
    const activeItem =
        items.find((item) => item.value === currentValue) ||
        items.find((item) => !item.disabled) ||
        items[0];

    const isVertical = orientation === "vertical";

    const sizeClasses = {
        sm: "text-xs px-3 py-1.5",
        md: "text-sm px-4 py-2",
        lg: "text-base px-5 py-2.5",
    };

    const listClass = cn(
        "flex",
        isVertical ? "flex-col gap-2 w-full md:w-64" : "flex-wrap gap-2",
        variant === "pill" && "rounded-2xl bg-neutral-100 dark:bg-neutral-50 p-1",
        variant === "underline" && "border-b border-neutral-200"
    );

    const tabBaseClass = cn(
        "inline-flex items-center gap-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
        sizeClasses[size],
        fullWidth && "flex-1 justify-center"
    );

    const tabVariantClass =
        variant === "pill"
            ? "rounded-xl text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70 dark:hover:bg-neutral-200"
            : "rounded-none border-b-2 border-transparent text-neutral-500 hover:text-neutral-900";

    const tabActiveClass =
        variant === "pill"
            ? "bg-neutral-900 text-neutral-50 shadow-sm shadow-neutral-900/10"
            : "border-primary text-neutral-900";

    const contentClass = cn(
        "rounded-2xl border border-neutral-200 bg-neutral-50 p-6",
        isVertical ? "flex-1" : "w-full"
    );

    const handleSelect = (item: TabItem) => {
        if (item.disabled) {
            return;
        }

        if (value === undefined) {
            setInternalValue(item.value);
        }

        onValueChange?.(item.value);
    };

    return (
        <div
            className={cn(
                isVertical ? "flex flex-col gap-6 md:flex-row" : "space-y-6",
                className
            )}
            {...props}
        >
            <div
                role="tablist"
                aria-orientation={orientation}
                className={listClass}
            >
                {items.map((item) => {
                    const isActive = activeItem?.value === item.value;
                    const tabId = `${baseId}-tab-${toSafeId(item.value)}`;
                    const panelId = `${baseId}-panel-${toSafeId(item.value)}`;

                    return (
                        <button
                            key={item.value}
                            id={tabId}
                            role="tab"
                            type="button"
                            aria-selected={isActive}
                            aria-controls={panelId}
                            tabIndex={isActive ? 0 : -1}
                            disabled={item.disabled}
                            onClick={() => handleSelect(item)}
                            className={cn(
                                tabBaseClass,
                                tabVariantClass,
                                isActive && tabActiveClass,
                                item.disabled && "opacity-50 cursor-not-allowed"
                            )}
                        >
                            {item.icon && (
                                <span className="flex items-center text-base">{item.icon}</span>
                            )}
                            <span>{item.label}</span>
                            {item.badge && (
                                <span className="ml-1 rounded-full bg-neutral-200 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
                                    {item.badge}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {activeItem && (
                <div
                    role="tabpanel"
                    id={`${baseId}-panel-${toSafeId(activeItem.value)}`}
                    aria-labelledby={`${baseId}-tab-${toSafeId(activeItem.value)}`}
                    className={contentClass}
                >
                    {activeItem.content}
                </div>
            )}
        </div>
    );
};

Tabs.displayName = "Tabs";
