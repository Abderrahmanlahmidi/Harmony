import React from "react";
import { cn } from "../utils/cn";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../atoms/Card";

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    value: string;
    change?: string;
    changeTone?: "positive" | "negative" | "neutral";
    description?: string;
    icon?: React.ReactNode;
    footer?: React.ReactNode;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
    (
        {
            title,
            value,
            change,
            changeTone = "neutral",
            description,
            icon,
            footer,
            className,
            ...props
        },
        ref
    ) => {
        const toneClasses = {
            positive: "text-success",
            negative: "text-danger",
            neutral: "text-neutral-500",
        };

        return (
            <Card ref={ref} className={cn("p-0", className)} {...props}>
                <CardHeader className="flex-row items-start justify-between gap-4">
                    <div className="space-y-2">
                        <CardDescription className="text-xs uppercase tracking-[0.2em]">
                            {title}
                        </CardDescription>
                        <CardTitle className="text-3xl">{value}</CardTitle>
                        {description && (
                            <div className="text-sm text-neutral-500">{description}</div>
                        )}
                    </div>
                    {icon && (
                        <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-700">
                            {icon}
                        </div>
                    )}
                </CardHeader>
                {(change || footer) && (
                    <CardFooter className="justify-between">
                        {change && (
                            <span className={cn("text-sm font-semibold", toneClasses[changeTone])}>
                                {change}
                            </span>
                        )}
                        {footer && <div>{footer}</div>}
                    </CardFooter>
                )}
            </Card>
        );
    }
);

StatCard.displayName = "StatCard";
