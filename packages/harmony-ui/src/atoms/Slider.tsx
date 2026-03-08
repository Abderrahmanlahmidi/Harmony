import React, { useEffect, useMemo, useState } from "react";
import { cn } from "../utils/cn";

const toNumber = (value: unknown, fallback: number) => {
    if (value === undefined || value === null || value === "") return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
};

export interface SliderProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange"> {
    label?: string;
    description?: string;
    helperText?: string;
    error?: string | boolean;
    success?: string | boolean;
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
    showValue?: boolean;
    showMinMax?: boolean;
    formatValue?: (value: number) => string;
    onValueChange?: (value: number) => void;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
    (
        {
            className,
            label,
            description,
            helperText,
            error,
            success,
            size = "md",
            fullWidth = false,
            showValue = true,
            showMinMax = true,
            formatValue,
            onValueChange,
            onChange,
            disabled,
            id,
            min,
            max,
            step,
            value,
            defaultValue,
            ...props
        },
        ref
    ) => {
        const minValue = toNumber(min, 0);
        const maxValue = toNumber(max, 100);
        const stepValue = toNumber(step, 1);
        const isControlled = value !== undefined;

        const clamp = (val: number) => Math.min(maxValue, Math.max(minValue, val));

        const [internalValue, setInternalValue] = useState<number>(() =>
            clamp(toNumber(defaultValue, minValue))
        );

        useEffect(() => {
            if (!isControlled) return;
            setInternalValue(clamp(toNumber(value, minValue)));
        }, [isControlled, minValue, value, maxValue]);

        useEffect(() => {
            if (!isControlled) {
                setInternalValue((prev) => clamp(prev));
            }
        }, [isControlled, minValue, maxValue]);

        const currentValue = isControlled
            ? clamp(toNumber(value, minValue))
            : internalValue;

        const displayValue = useMemo(() => {
            if (formatValue) return formatValue(currentValue);
            return String(currentValue);
        }, [currentValue, formatValue]);

        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const nextValue = clamp(toNumber(event.target.value, minValue));
            if (!isControlled) {
                setInternalValue(nextValue);
            }
            onValueChange?.(nextValue);
            onChange?.(event);
        };

        const fieldId = id || `slider-${Math.random().toString(36).slice(2, 9)}`;
        const message =
            typeof error === "string"
                ? error
                : typeof success === "string"
                    ? success
                    : helperText;
        const messageId = message ? `${fieldId}-message` : undefined;

        const accentClass = error
            ? "accent-danger"
            : success
                ? "accent-success"
                : "accent-primary";

        const sizes = {
            sm: "h-2",
            md: "h-2.5",
            lg: "h-3",
        };

        return (
            <div
                className={cn(
                    "flex flex-col gap-2",
                    fullWidth ? "w-full" : "w-auto max-w-xl",
                    disabled && "opacity-60",
                    className
                )}
            >
                {(label || showValue) && (
                    <div
                        className={cn(
                            "flex items-center",
                            label ? "justify-between" : "justify-end"
                        )}
                    >
                        {label && (
                            <label
                                htmlFor={fieldId}
                                className={cn(
                                    "text-sm font-medium transition-colors duration-200 ml-1",
                                    error
                                        ? "text-danger"
                                        : success
                                            ? "text-success"
                                            : "text-neutral-700"
                                )}
                            >
                                {label}
                            </label>
                        )}
                        {showValue && (
                            <span
                                className={cn(
                                    "text-sm font-semibold",
                                    error
                                        ? "text-danger"
                                        : success
                                            ? "text-success"
                                            : "text-neutral-700"
                                )}
                            >
                                {displayValue}
                            </span>
                        )}
                    </div>
                )}

                {description && (
                    <p className="text-xs text-neutral-500 ml-1">{description}</p>
                )}

                <div className="flex flex-col gap-2">
                    <input
                        {...props}
                        ref={ref}
                        id={fieldId}
                        type="range"
                        min={minValue}
                        max={maxValue}
                        step={stepValue}
                        value={currentValue}
                        disabled={disabled}
                        onChange={handleChange}
                        aria-invalid={Boolean(error)}
                        aria-describedby={messageId}
                        className={cn(
                            "w-full cursor-pointer rounded-full bg-neutral-200",
                            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10",
                            sizes[size],
                            accentClass,
                            disabled && "cursor-not-allowed"
                        )}
                    />

                    {showMinMax && (
                        <div className="flex items-center justify-between text-xs text-neutral-400">
                            <span>{formatValue ? formatValue(minValue) : minValue}</span>
                            <span>{formatValue ? formatValue(maxValue) : maxValue}</span>
                        </div>
                    )}
                </div>

                {message && (
                    <p
                        id={messageId}
                        className={cn(
                            "text-xs ml-1 transition-all duration-200",
                            error ? "text-danger" : success ? "text-success" : "text-neutral-500"
                        )}
                    >
                        {message}
                    </p>
                )}
            </div>
        );
    }
);

Slider.displayName = "Slider";
