import React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";

export type BreadcrumbItem = {
    label: string;
    href?: string;
    icon?: React.ReactNode;
    current?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "muted";
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
    items,
    separator = <ChevronRight size={14} />,
    size = "md",
    variant = "default",
    className,
    ...props
}) => {
    if (!items || items.length === 0) {
        return null;
    }

    const sizeClasses = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
    };

    const textClass = variant === "muted" ? "text-neutral-500" : "text-neutral-700";
    const linkClass = variant === "muted" ? "text-neutral-500 hover:text-neutral-900" : "text-neutral-700 hover:text-neutral-900";

    return (
        <nav
            aria-label="Breadcrumb"
            className={cn("w-full", sizeClasses[size], className)}
            {...props}
        >
            <ol className="flex flex-wrap items-center gap-2">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    const isCurrent = item.current || isLast;

                    const content = (
                        <span className="flex items-center gap-2">
                            {item.icon && <span className="text-neutral-400">{item.icon}</span>}
                            <span>{item.label}</span>
                        </span>
                    );

                    return (
                        <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                            {item.href && !item.disabled && !isCurrent ? (
                                <a
                                    href={item.href}
                                    className={cn("font-semibold transition-colors", linkClass)}
                                >
                                    {content}
                                </a>
                            ) : item.onClick && !item.disabled && !isCurrent ? (
                                <button
                                    type="button"
                                    onClick={item.onClick}
                                    className={cn("font-semibold transition-colors", linkClass)}
                                >
                                    {content}
                                </button>
                            ) : (
                                <span
                                    className={cn(
                                        "font-semibold",
                                        isCurrent ? "text-neutral-900" : textClass,
                                        item.disabled && "text-neutral-400"
                                    )}
                                    aria-current={isCurrent ? "page" : undefined}
                                >
                                    {content}
                                </span>
                            )}

                            {!isLast && (
                                <span className="text-neutral-400" aria-hidden="true">
                                    {separator}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

Breadcrumbs.displayName = "Breadcrumbs";
