import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "value" | "defaultValue" | "onChange"> {
    value?: Date | string;
    defaultValue?: Date | string;
    onChange?: (date: Date) => void;
    month?: number;
    year?: number;
    onMonthChange?: (month: number, year: number) => void;
    min?: Date | string;
    max?: Date | string;
    startOfWeek?: 0 | 1;
}

const toDate = (value?: Date | string) => {
    if (!value) return undefined;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date;
};

const isSameDay = (a?: Date, b?: Date) => {
    if (!a || !b) return false;
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
};

export const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
    (
        {
            className,
            value,
            defaultValue,
            onChange,
            month,
            year,
            onMonthChange,
            min,
            max,
            startOfWeek = 1,
            ...props
        },
        ref
    ) => {
        const initial = toDate(value) || toDate(defaultValue) || new Date();
        const [internalDate, setInternalDate] = useState<Date>(initial);

        const isControlled = value !== undefined;
        const selectedDate = isControlled ? toDate(value) : internalDate;

        const viewYear = year ?? (selectedDate?.getFullYear() ?? internalDate.getFullYear());
        const viewMonth = month ?? (selectedDate?.getMonth() ?? internalDate.getMonth());

        const minDate = toDate(min);
        const maxDate = toDate(max);

        const days = useMemo(() => {
            const firstDay = new Date(viewYear, viewMonth, 1);
            const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
            const offset = (firstDay.getDay() - startOfWeek + 7) % 7;
            const blanks = Array.from({ length: offset }).map(() => null);
            const monthDays = Array.from({ length: totalDays }, (_, idx) => idx + 1);
            return [...blanks, ...monthDays];
        }, [viewMonth, viewYear, startOfWeek]);

        const weekLabels = startOfWeek === 1
            ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        const handleMonthChange = (direction: number) => {
            const newDate = new Date(viewYear, viewMonth + direction, 1);
            if (onMonthChange) {
                onMonthChange(newDate.getMonth(), newDate.getFullYear());
            } else {
                setInternalDate(newDate);
            }
        };

        const handleSelect = (day: number) => {
            const next = new Date(viewYear, viewMonth, day);
            if (minDate && next < minDate) return;
            if (maxDate && next > maxDate) return;
            if (!isControlled) {
                setInternalDate(next);
            }
            onChange?.(next);
        };

        const monthLabel = new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric",
        }).format(new Date(viewYear, viewMonth, 1));

        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm",
                    className
                )}
                {...props}
            >
                <div className="flex items-center justify-between mb-6">
                    <div className="text-lg font-bold text-neutral-900">{monthLabel}</div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => handleMonthChange(-1)}
                            className="w-9 h-9 rounded-xl border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleMonthChange(1)}
                            className="w-9 h-9 rounded-xl border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-xs text-neutral-400 font-semibold mb-3">
                    {weekLabels.map((label) => (
                        <div key={label} className="text-center">
                            {label}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {days.map((day, index) => {
                        if (!day) {
                            return <div key={`empty-${index}`} />;
                        }
                        const date = new Date(viewYear, viewMonth, day);
                        const disabled = (minDate && date < minDate) || (maxDate && date > maxDate);
                        const isSelected = isSameDay(date, selectedDate);
                        const isToday = isSameDay(date, new Date());

                        return (
                            <button
                                key={day}
                                type="button"
                                onClick={() => handleSelect(day)}
                                disabled={disabled}
                                className={cn(
                                    "h-10 w-10 rounded-xl text-sm font-semibold transition-all",
                                    isSelected
                                        ? "bg-primary text-white shadow-md"
                                        : "text-neutral-700 hover:bg-neutral-100",
                                    isToday && !isSelected && "border border-neutral-200",
                                    disabled && "opacity-40 cursor-not-allowed"
                                )}
                            >
                                {day}
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }
);

Calendar.displayName = "Calendar";
