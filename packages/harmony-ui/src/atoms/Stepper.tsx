import React, { useMemo } from "react";
import { Check } from "lucide-react";
import { cn } from "../utils/cn";

export type StepStatus = "complete" | "active" | "upcoming";

export type StepItem = {
    label: string;
    description?: string;
    status?: StepStatus;
    icon?: React.ReactNode;
    disabled?: boolean;
};

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
    steps: StepItem[];
    currentStep?: number;
    orientation?: "horizontal" | "vertical";
    size?: "sm" | "md" | "lg";
    showNumbers?: boolean;
    variant?: "default" | "ghost";
    onStepClick?: (step: number, item: StepItem) => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const Stepper: React.FC<StepperProps> = ({
    steps,
    currentStep,
    orientation = "horizontal",
    size = "md",
    showNumbers = true,
    variant = "default",
    onStepClick,
    className,
    ...props
}) => {
    const totalSteps = steps.length;

    const normalizedSteps = useMemo(() => {
        if (totalSteps === 0) {
            return [];
        }

        const resolvedCurrent =
            currentStep !== undefined
                ? clamp(currentStep, 1, totalSteps)
                : undefined;

        let hasActive = false;

        return steps.map((step, index) => {
            let status: StepStatus | undefined = step.status;

            if (resolvedCurrent !== undefined) {
                status = index + 1 < resolvedCurrent ? "complete" : index + 1 === resolvedCurrent ? "active" : "upcoming";
            }

            if (!status) {
                if (!hasActive) {
                    status = "active";
                    hasActive = true;
                } else {
                    status = "upcoming";
                }
            }

            return {
                ...step,
                status,
            };
        });
    }, [steps, totalSteps, currentStep]);

    if (normalizedSteps.length === 0) {
        return null;
    }

    const sizeStyles = {
        sm: {
            circle: "h-7 w-7 text-xs",
            label: "text-sm",
            description: "text-xs",
            gap: "gap-2",
            connector: "w-8",
            vertical: "h-6",
        },
        md: {
            circle: "h-8 w-8 text-sm",
            label: "text-sm",
            description: "text-xs",
            gap: "gap-3",
            connector: "w-10",
            vertical: "h-8",
        },
        lg: {
            circle: "h-10 w-10 text-base",
            label: "text-base",
            description: "text-sm",
            gap: "gap-4",
            connector: "w-12",
            vertical: "h-10",
        },
    };

    const isVertical = orientation === "vertical";

    const getStatusClasses = (status: StepStatus, disabled?: boolean) => {
        if (disabled) {
            return "border-neutral-200 text-neutral-300 bg-neutral-100";
        }

        if (status === "complete") {
            return "border-primary bg-primary text-white";
        }

        if (status === "active") {
            return variant === "ghost"
                ? "border-primary text-primary"
                : "border-primary text-primary bg-primary/10";
        }

        return variant === "ghost"
            ? "border-neutral-200 text-neutral-400"
            : "border-neutral-200 text-neutral-400 bg-neutral-50";
    };

    const renderStepIcon = (step: StepItem, index: number) => {
        if (step.status === "complete") {
            return <Check size={16} className="text-white" />;
        }

        if (step.icon) {
            return step.icon;
        }

        if (showNumbers) {
            return <span>{index + 1}</span>;
        }

        return <span className="h-2 w-2 rounded-full bg-current" />;
    };

    return (
        <div
            className={cn(
                isVertical ? "space-y-4" : "flex flex-wrap items-center",
                className
            )}
            {...props}
        >
            {normalizedSteps.map((step, index) => {
                const isLast = index === normalizedSteps.length - 1;
                const status = step.status || "upcoming";
                const isActive = status === "active";
                const isInteractive = !!onStepClick && !step.disabled;
                const lineColor = status === "complete" ? "bg-primary" : "bg-neutral-200";

                const content = (
                    <div className={cn("flex items-start", sizeStyles[size].gap)}>
                        <div className="flex flex-col items-center">
                            <span
                                className={cn(
                                    "flex items-center justify-center rounded-full border font-semibold transition-colors",
                                    sizeStyles[size].circle,
                                    getStatusClasses(status, step.disabled)
                                )}
                            >
                                {renderStepIcon(step, index)}
                            </span>
                            {isVertical && !isLast && (
                                <span
                                    className={cn("mt-2 w-px", sizeStyles[size].vertical, lineColor)}
                                />
                            )}
                        </div>
                        <div className="flex flex-col gap-1">
                            <span
                                className={cn(
                                    "font-semibold",
                                    sizeStyles[size].label,
                                    isActive ? "text-neutral-900" : "text-neutral-600"
                                )}
                                aria-current={isActive ? "step" : undefined}
                            >
                                {step.label}
                            </span>
                            {step.description && (
                                <span
                                    className={cn(
                                        "text-neutral-500",
                                        sizeStyles[size].description
                                    )}
                                >
                                    {step.description}
                                </span>
                            )}
                        </div>
                    </div>
                );

                return (
                    <div
                        key={`${step.label}-${index}`}
                        className={cn(
                            isVertical ? "" : "flex items-center",
                            step.disabled && "opacity-60"
                        )}
                    >
                        {isInteractive ? (
                            <button
                                type="button"
                                onClick={() => onStepClick?.(index + 1, step)}
                                className="text-left"
                            >
                                {content}
                            </button>
                        ) : (
                            content
                        )}

                        {!isVertical && !isLast && (
                            <span
                                className={cn(
                                    "mx-4 h-px",
                                    sizeStyles[size].connector,
                                    lineColor
                                )}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

Stepper.displayName = "Stepper";
