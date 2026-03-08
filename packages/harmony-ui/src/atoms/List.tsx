import React from "react";
import { cn } from "../utils/cn";

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
    bordered?: boolean;
}

export const List = React.forwardRef<HTMLUListElement, ListProps>(
    ({ className, bordered = false, ...props }, ref) => {
        return (
            <ul
                ref={ref}
                className={cn(
                    "space-y-3",
                    bordered && "divide-y divide-neutral-200 rounded-2xl border border-neutral-200",
                    className
                )}
                {...props}
            />
        );
    }
);

List.displayName = "List";

export interface ListItemProps extends React.HTMLAttributes<HTMLLIElement> {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    meta?: React.ReactNode;
    action?: React.ReactNode;
}

export const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
    ({ className, title, description, icon, meta, action, ...props }, ref) => {
        return (
            <li
                ref={ref}
                className={cn(
                    "flex items-start gap-4 p-4 rounded-2xl bg-neutral-50",
                    className
                )}
                {...props}
            >
                {icon && (
                    <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-600">
                        {icon}
                    </div>
                )}
                <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-4">
                        <div className="font-semibold text-neutral-900">{title}</div>
                        {meta && <div className="text-xs text-neutral-400 font-medium">{meta}</div>}
                    </div>
                    {description && (
                        <p className="text-sm text-neutral-500">{description}</p>
                    )}
                </div>
                {action && <div className="flex items-center">{action}</div>}
            </li>
        );
    }
);

ListItem.displayName = "ListItem";
