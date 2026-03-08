import React from "react";
import { cn } from "../utils/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string;
    alt?: string;
    name?: string;
    fallback?: React.ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    shape?: "circle" | "square";
    status?: "online" | "offline" | "busy" | "away";
}

const getInitials = (name?: string) => {
    if (!name) return "";
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length === 0) return "";
    if (parts.length === 1) return parts[0][0]?.toUpperCase() || "";
    return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
};

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
    (
        {
            src,
            alt,
            name,
            fallback,
            size = "md",
            shape = "circle",
            status,
            className,
            ...props
        },
        ref
    ) => {
        const sizes = {
            sm: "w-8 h-8 text-xs",
            md: "w-10 h-10 text-sm",
            lg: "w-12 h-12 text-base",
            xl: "w-16 h-16 text-lg",
        };

        const statusColors = {
            online: "bg-success",
            offline: "bg-neutral-400",
            busy: "bg-danger",
            away: "bg-warning",
        } as const;

        const initials = getInitials(name || alt);
        const content =
            src ? (
                <img
                    src={src}
                    alt={alt || name || "Avatar"}
                    className="w-full h-full object-cover"
                />
            ) : fallback ? (
                fallback
            ) : (
                <span className="font-bold text-neutral-700 dark:text-neutral-100">
                    {initials || "?"}
                </span>
            );

        return (
            <div
                ref={ref}
                className={cn(
                    "relative inline-flex shrink-0 items-center justify-center",
                    sizes[size],
                    className
                )}
                {...props}
            >
                <div
                    className={cn(
                        "w-full h-full overflow-hidden inline-flex items-center justify-center bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-100",
                        shape === "circle" ? "rounded-full" : "rounded-2xl"
                    )}
                >
                    {content}
                </div>
                {status && (
                    <span
                        className={cn(
                            "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-neutral-900",
                            statusColors[status]
                        )}
                    />
                )}
            </div>
        );
    }
);

Avatar.displayName = "Avatar";
