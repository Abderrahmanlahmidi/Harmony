import React, { useEffect, useMemo, useRef } from "react";
import Chart from "chart.js/auto";
import type { ChartConfiguration } from "chart.js";
import { cn } from "../utils/cn";

const FALLBACK_PRIMARY_COLOR = "rgb(59, 130, 246)";
const FALLBACK_TRACK_COLOR = "rgb(229, 231, 235)";
const GRID_COLOR = "rgba(148, 163, 184, 0.2)";
const WHITE = "#ffffff";

export interface BaseChartProps extends React.HTMLAttributes<HTMLDivElement> {
    data: number[];
    height?: number;
    colorClassName?: string;
    showGrid?: boolean;
    animate?: boolean;
    animationDuration?: number;
    animationDelay?: number;
}

type CartesianVariant = "line" | "area" | "bar";

const toMilliseconds = (seconds: number) => Math.max(0, Math.round(seconds * 1000));

const getColorFromElement = (element: HTMLElement | null, fallback: string) => {
    if (!element || typeof window === "undefined") {
        return fallback;
    }

    const computed = window.getComputedStyle(element).color;
    return computed && computed !== "rgba(0, 0, 0, 0)" ? computed : fallback;
};

const withAlpha = (color: string, alpha: number) => {
    const normalizedAlpha = Math.max(0, Math.min(alpha, 1));

    if (color.startsWith("rgba(")) {
        const channels = color.slice(5, -1).split(",").map((part) => part.trim());
        if (channels.length >= 3) {
            return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${normalizedAlpha})`;
        }
    }

    if (color.startsWith("rgb(")) {
        const channels = color.slice(4, -1).split(",").map((part) => part.trim());
        if (channels.length === 3) {
            return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${normalizedAlpha})`;
        }
    }

    if (color.startsWith("#")) {
        const hex = color.slice(1);
        const expanded = hex.length === 3
            ? hex.split("").map((char) => char + char).join("")
            : hex;

        if (expanded.length === 6) {
            const red = Number.parseInt(expanded.slice(0, 2), 16);
            const green = Number.parseInt(expanded.slice(2, 4), 16);
            const blue = Number.parseInt(expanded.slice(4, 6), 16);
            return `rgba(${red}, ${green}, ${blue}, ${normalizedAlpha})`;
        }
    }

    return color;
};

interface CartesianChartProps extends BaseChartProps {
    variant: CartesianVariant;
}

const CartesianChart: React.FC<CartesianChartProps> = ({
    variant,
    data,
    height = 160,
    colorClassName = "text-primary",
    showGrid = true,
    animate = true,
    animationDuration = 0.8,
    animationDelay = 0,
    className,
    style,
    ...props
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const colorProbeRef = useRef<HTMLSpanElement>(null);
    const chartRef = useRef<Chart<"line" | "bar", number[], string> | null>(null);

    const labels = useMemo(
        () => data.map((_, index) => `${index + 1}`),
        [data]
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        const colorProbe = colorProbeRef.current;

        if (!canvas || !colorProbe) {
            return;
        }

        const color = getColorFromElement(colorProbe, FALLBACK_PRIMARY_COLOR);
        const duration = toMilliseconds(animationDuration);
        const delay = toMilliseconds(animationDelay);

        const baseOptions: ChartConfiguration<"line" | "bar", number[], string>["options"] = {
            responsive: true,
            maintainAspectRatio: false,
            animation: animate
                ? {
                    duration,
                    delay,
                    easing: "easeOutQuart",
                }
                : false,
            plugins: {
                legend: {
                    display: false,
                },
            },
            scales: {
                x: {
                    display: false,
                    grid: {
                        display: showGrid,
                        color: GRID_COLOR,
                    },
                    ticks: {
                        display: false,
                    },
                },
                y: {
                    display: false,
                    grid: {
                        display: showGrid,
                        color: GRID_COLOR,
                    },
                    ticks: {
                        display: false,
                    },
                },
            },
        };

        const config: ChartConfiguration<"line" | "bar", number[], string> = variant === "bar"
            ? {
                type: "bar",
                data: {
                    labels,
                    datasets: [
                        {
                            data,
                            backgroundColor: withAlpha(color, 0.78),
                            borderColor: color,
                            borderWidth: 1,
                            borderRadius: 10,
                            borderSkipped: false,
                            maxBarThickness: 36,
                        },
                    ],
                },
                options: baseOptions,
            }
            : {
                type: "line",
                data: {
                    labels,
                    datasets: [
                        {
                            data,
                            borderColor: color,
                            backgroundColor: withAlpha(color, variant === "area" ? 0.18 : 0.08),
                            pointBackgroundColor: color,
                            pointBorderColor: WHITE,
                            pointBorderWidth: 2,
                            pointRadius: 3,
                            pointHoverRadius: 5,
                            borderWidth: 2.5,
                            fill: variant === "area",
                            tension: 0.35,
                        },
                    ],
                },
                options: {
                    ...baseOptions,
                    elements: {
                        line: {
                            tension: 0.35,
                        },
                    },
                },
            };

        chartRef.current?.destroy();
        chartRef.current = new Chart(canvas, config);

        return () => {
            chartRef.current?.destroy();
            chartRef.current = null;
        };
    }, [
        data,
        labels,
        variant,
        showGrid,
        animate,
        animationDuration,
        animationDelay,
        colorClassName,
    ]);

    return (
        <div className={cn("relative w-full", className)} style={{ height, ...style }} {...props}>
            <span ref={colorProbeRef} className={cn("absolute h-0 w-0 opacity-0", colorClassName)} />
            <canvas ref={canvasRef} className="h-full w-full" />
        </div>
    );
};

export const LineChart: React.FC<BaseChartProps> = (props) => (
    <CartesianChart variant="line" {...props} />
);

export const AreaChart: React.FC<BaseChartProps> = (props) => (
    <CartesianChart variant="area" {...props} />
);

export const BarChart: React.FC<BaseChartProps> = ({
    showGrid = false,
    ...props
}) => (
    <CartesianChart variant="bar" showGrid={showGrid} {...props} />
);

export interface CircleChartProps extends React.HTMLAttributes<HTMLDivElement> {
    value: number;
    max?: number;
    size?: number;
    strokeWidth?: number;
    colorClassName?: string;
    trackClassName?: string;
    showValue?: boolean;
    label?: string;
    valueFormatter?: (value: number, max: number) => string;
    animate?: boolean;
    animationDuration?: number;
    animationDelay?: number;
}

export const CircleChart: React.FC<CircleChartProps> = ({
    value,
    max = 100,
    size = 160,
    strokeWidth = 10,
    colorClassName = "text-primary",
    trackClassName = "text-neutral-200",
    showValue = true,
    label,
    valueFormatter,
    animate = true,
    animationDuration = 0.8,
    animationDelay = 0,
    className,
    style,
    ...props
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const progressProbeRef = useRef<HTMLSpanElement>(null);
    const trackProbeRef = useRef<HTMLSpanElement>(null);
    const chartRef = useRef<Chart<"doughnut", number[], string> | null>(null);

    const normalizedMax = max > 0 ? max : 100;
    const clampedValue = Math.max(0, Math.min(value, normalizedMax));
    const remaining = Math.max(normalizedMax - clampedValue, 0);
    const progress = normalizedMax > 0 ? clampedValue / normalizedMax : 0;
    const percentage = Math.round(progress * 100);
    const displayValue = valueFormatter
        ? valueFormatter(clampedValue, max)
        : `${percentage}%`;

    useEffect(() => {
        const canvas = canvasRef.current;
        const progressProbe = progressProbeRef.current;
        const trackProbe = trackProbeRef.current;

        if (!canvas || !progressProbe || !trackProbe) {
            return;
        }

        const progressColor = getColorFromElement(progressProbe, FALLBACK_PRIMARY_COLOR);
        const trackColor = getColorFromElement(trackProbe, FALLBACK_TRACK_COLOR);
        const duration = toMilliseconds(animationDuration);
        const delay = toMilliseconds(animationDelay);
        const cutout = `${Math.max(0, Math.min(95, 100 - (strokeWidth / size) * 200))}%`;

        const config: ChartConfiguration<"doughnut", number[], string> = {
            type: "doughnut",
            data: {
                labels: ["Value", "Remaining"],
                datasets: [
                    {
                        data: [clampedValue, remaining],
                        backgroundColor: [progressColor, trackColor],
                        borderWidth: 0,
                        hoverOffset: 0,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout,
                rotation: -90,
                circumference: 360,
                animation: animate
                    ? {
                        duration,
                        delay,
                        easing: "easeOutQuart",
                    }
                    : false,
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
                events: [],
            },
        };

        chartRef.current?.destroy();
        chartRef.current = new Chart(canvas, config);

        return () => {
            chartRef.current?.destroy();
            chartRef.current = null;
        };
    }, [
        clampedValue,
        remaining,
        size,
        strokeWidth,
        colorClassName,
        trackClassName,
        animate,
        animationDuration,
        animationDelay,
    ]);

    return (
        <div
            className={cn("relative inline-flex items-center justify-center", className)}
            style={{ width: size, height: size, ...style }}
            {...props}
        >
            <span ref={progressProbeRef} className={cn("absolute h-0 w-0 opacity-0", colorClassName)} />
            <span ref={trackProbeRef} className={cn("absolute h-0 w-0 opacity-0", trackClassName)} />
            <canvas ref={canvasRef} className="h-full w-full" />
            {showValue && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <div className="text-2xl font-bold text-neutral-900">{displayValue}</div>
                    {label && <div className="text-xs text-neutral-500">{label}</div>}
                </div>
            )}
        </div>
    );
};
