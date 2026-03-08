import React from "react";
import { X } from "lucide-react";
import { cn } from "../utils/cn";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "neutral" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline";
    size?: "sm" | "md" | "lg";
    icon?: React.ReactNode;
    onRemove?: () => void;
}

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
    ({ className, variant = "default", size = "md", icon, onRemove, children, ...props }, ref) => {
        const sizes = {
            sm: "text-xs px-2.5 py-1 gap-1.5",
            md: "text-sm px-3 py-1.5 gap-2",
            lg: "text-base px-4 py-2 gap-2.5",
        };

        const variants = {
            default: "bg-neutral-900 text-neutral-50",
            neutral: "bg-neutral-100 text-neutral-700",
            primary: "bg-primary/10 text-primary",
            secondary: "bg-secondary/10 text-secondary",
            success: "bg-success/10 text-success",
            warning: "bg-warning/10 text-warning",
            danger: "bg-danger/10 text-danger",
            outline: "border border-neutral-200 text-neutral-700 bg-transparent",
        };

        return (
            <span
                ref={ref}
                className={cn(
                    "inline-flex items-center rounded-full font-semibold",
                    sizes[size],
                    variants[variant],
                    className
                )}
                {...props}
            >
                {icon && <span className="flex items-center">{icon}</span>}
                <span>{children}</span>
                {onRemove && (
                    <button
                        type="button"
                        onClick={onRemove}
                        className="ml-1 rounded-full p-1 hover:bg-black/10 transition-colors"
                        aria-label="Remove tag"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </span>
        );
    }
);

Tag.displayName = "Tag";
