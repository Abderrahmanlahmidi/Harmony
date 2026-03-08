import React from "react";
import { cn } from "../utils/cn";

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn("space-y-6", className)} {...props}>
                {children}
            </div>
        );
    }
);

Timeline.displayName = "Timeline";

export interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    time?: string;
    description?: string;
    status?: "default" | "success" | "warning" | "danger";
    icon?: React.ReactNode;
}

export const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
    (
        { className, title, time, description, status = "default", icon, ...props },
        ref
    ) => {
        const statusColors = {
            default: "bg-neutral-300",
            success: "bg-success",
            warning: "bg-warning",
            danger: "bg-danger",
        };

        return (
            <div ref={ref} className={cn("flex gap-4", className)} {...props}>
                <div className="flex flex-col items-center">
                    <div
                        className={cn(
                            "w-3 h-3 rounded-full border-4 border-white shadow",
                            statusColors[status]
                        )}
                    />
                    <div className="w-px flex-1 bg-neutral-200 mt-2" />
                </div>
                <div className="flex-1 pb-6">
                    <div className="flex items-center gap-3">
                        {icon && (
                            <div className="w-9 h-9 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-600">
                                {icon}
                            </div>
                        )}
                        <div>
                            <div className="font-semibold text-neutral-900">{title}</div>
                            {time && <div className="text-xs text-neutral-400">{time}</div>}
                        </div>
                    </div>
                    {description && (
                        <p className="mt-3 text-sm text-neutral-500">{description}</p>
                    )}
                </div>
            </div>
        );
    }
);

TimelineItem.displayName = "TimelineItem";
