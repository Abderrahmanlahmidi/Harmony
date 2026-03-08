import React, { useState } from "react";
import { cn } from "../utils/cn";

export interface TextareaProps
    extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size" | "onChange"> {
    variant?: "default" | "filled";
    size?: "sm" | "md" | "lg";
    label?: string;
    description?: string;
    helperText?: string;
    error?: string | boolean;
    success?: string | boolean;
    fullWidth?: boolean;
    onValueChange?: (value: string) => void;
    onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            className,
            variant = "default",
            size = "md",
            label,
            description,
            helperText,
            error,
            success,
            fullWidth = false,
            disabled,
            id,
            onFocus,
            onBlur,
            onValueChange,
            onChange,
            rows = 4,
            ...props
        },
        ref
    ) => {
        const [isFocused, setIsFocused] = useState(false);
        const inputId = id || `textarea-${Math.random().toString(36).slice(2, 9)}`;

        const handleFocus = (event: React.FocusEvent<HTMLTextAreaElement>) => {
            setIsFocused(true);
            onFocus?.(event);
        };

        const handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>) => {
            setIsFocused(false);
            onBlur?.(event);
        };

        const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
            onValueChange?.(event.target.value);
            onChange?.(event);
        };

        const containerClasses = cn(
            "flex flex-col gap-1.5 transition-all duration-200",
            fullWidth ? "w-full" : "w-auto max-w-md"
        );

        const inputWrapperClasses = cn(
            "relative flex transition-all duration-200 rounded-xl border-2",
            variant === "default" && "bg-white dark:bg-neutral-50 border-neutral-200 dark:border-neutral-200",
            variant === "filled" &&
            "bg-neutral-50 dark:bg-neutral-100 border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-200",
            isFocused &&
            !error &&
            !success &&
            "border-primary ring-4 ring-primary/10 dark:ring-primary/20",
            error &&
            "border-danger text-danger focus-within:ring-4 focus-within:ring-danger/10 dark:focus-within:ring-danger/20",
            success &&
            !error &&
            "border-success text-success focus-within:ring-4 focus-within:ring-success/10 dark:focus-within:ring-success/20",
            disabled && "opacity-50 pointer-events-none",
            className
        );

        const inputClasses = cn(
            "w-full bg-transparent border-none outline-none text-neutral-900 dark:text-neutral-900 placeholder-neutral-400 dark:placeholder-neutral-400 disabled:cursor-not-allowed",
            "transition-colors duration-200 resize-y",
            size === "sm" && "px-3 py-2 text-sm min-h-[96px]",
            size === "md" && "px-4 py-3 text-base min-h-[120px]",
            size === "lg" && "px-5 py-4 text-lg min-h-[160px]"
        );

        return (
            <div className={containerClasses}>
                {label && (
                    <label
                        htmlFor={inputId}
                        className={cn(
                            "text-sm font-medium transition-colors duration-200 ml-1",
                            error
                                ? "text-danger"
                                : success
                                    ? "text-success"
                                    : "text-neutral-700 dark:text-neutral-700"
                        )}
                    >
                        {label}
                    </label>
                )}

                {description && (
                    <p className="text-xs text-neutral-500 ml-1">{description}</p>
                )}

                <div className={inputWrapperClasses}>
                    <textarea
                        ref={ref}
                        id={inputId}
                        rows={rows}
                        disabled={disabled}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        onChange={handleChange}
                        className={inputClasses}
                        {...props}
                    />
                </div>

                {(helperText ||
                    typeof error === "string" ||
                    typeof success === "string") && (
                        <p
                            className={cn(
                                "text-xs ml-1 transition-all duration-200",
                                error
                                    ? "text-danger"
                                    : success
                                        ? "text-success"
                                        : "text-neutral-500 dark:text-neutral-500"
                            )}
                        >
                            {typeof error === "string"
                                ? error
                                : typeof success === "string"
                                    ? success
                                    : helperText}
                        </p>
                    )}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";
