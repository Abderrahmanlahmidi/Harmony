import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from "lucide-react";
import { cn } from "../utils/cn";

export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
    totalPages: number;
    page?: number;
    defaultPage?: number;
    onPageChange?: (page: number) => void;
    siblingCount?: number;
    boundaryCount?: number;
    showEdges?: boolean;
    showJump?: boolean;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "ghost";
    disabled?: boolean;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const range = (start: number, end: number) => {
    const output: number[] = [];
    for (let i = start; i <= end; i += 1) {
        output.push(i);
    }
    return output;
};

const getPaginationItems = (
    totalPages: number,
    currentPage: number,
    siblingCount: number,
    boundaryCount: number
) => {
    const totalNumbers = boundaryCount * 2 + siblingCount * 2 + 3;
    const totalBlocks = totalNumbers + 2;

    if (totalPages <= totalBlocks) {
        return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, boundaryCount + 2);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages - boundaryCount - 1);

    const showLeftEllipsis = leftSiblingIndex > boundaryCount + 2;
    const showRightEllipsis = rightSiblingIndex < totalPages - boundaryCount - 1;

    const items: Array<number | "ellipsis-left" | "ellipsis-right"> = [];

    items.push(...range(1, boundaryCount));

    if (showLeftEllipsis) {
        items.push("ellipsis-left");
    } else {
        items.push(...range(boundaryCount + 1, leftSiblingIndex - 1));
    }

    items.push(...range(leftSiblingIndex, rightSiblingIndex));

    if (showRightEllipsis) {
        items.push("ellipsis-right");
    } else {
        items.push(...range(rightSiblingIndex + 1, totalPages - boundaryCount));
    }

    items.push(...range(totalPages - boundaryCount + 1, totalPages));

    return items;
};

export const Pagination: React.FC<PaginationProps> = ({
    totalPages,
    page,
    defaultPage = 1,
    onPageChange,
    siblingCount = 1,
    boundaryCount = 1,
    showEdges = true,
    showJump = false,
    size = "md",
    variant = "default",
    disabled = false,
    className,
    ...props
}) => {
    const safeTotal = Math.max(0, Math.floor(totalPages));

    const [internalPage, setInternalPage] = useState(() => {
        const initial = clamp(defaultPage, 1, Math.max(1, safeTotal));
        return initial;
    });

    useEffect(() => {
        if (page !== undefined) {
            return;
        }

        setInternalPage((current) => clamp(current, 1, Math.max(1, safeTotal)));
    }, [page, safeTotal]);

    if (safeTotal <= 1) {
        return null;
    }

    const currentPage = clamp(page ?? internalPage, 1, safeTotal);

    const paginationItems = useMemo(
        () => getPaginationItems(safeTotal, currentPage, siblingCount, boundaryCount),
        [safeTotal, currentPage, siblingCount, boundaryCount]
    );

    const sizeClasses = {
        sm: "h-8 min-w-[2rem] px-2 text-xs",
        md: "h-9 min-w-[2.25rem] px-3 text-sm",
        lg: "h-11 min-w-[2.75rem] px-4 text-base",
    };

    const baseButton = cn(
        "inline-flex items-center justify-center rounded-xl border font-semibold transition-colors",
        sizeClasses[size]
    );

    const buttonVariant = variant === "ghost"
        ? "border-transparent text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
        : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100";

    const activeVariant = variant === "ghost"
        ? "bg-neutral-900 text-neutral-50 border-neutral-900"
        : "bg-neutral-900 text-neutral-50 border-neutral-900";

    const handleChange = (nextPage: number) => {
        if (disabled) return;
        const value = clamp(nextPage, 1, safeTotal);
        if (page === undefined) {
            setInternalPage(value);
        }
        onPageChange?.(value);
    };

    const jumpSize = Math.max(1, siblingCount * 2 + 1);

    return (
        <div
            className={cn("flex flex-wrap items-center gap-2", className)}
            {...props}
        >
            {showEdges && (
                <button
                    type="button"
                    onClick={() => handleChange(1)}
                    disabled={disabled || currentPage === 1}
                    aria-label="Go to first page"
                    className={cn(
                        baseButton,
                        buttonVariant,
                        (disabled || currentPage === 1) && "opacity-50 cursor-not-allowed"
                    )}
                >
                    <ChevronsLeft size={16} />
                </button>
            )}

            <button
                type="button"
                onClick={() => handleChange(currentPage - 1)}
                disabled={disabled || currentPage === 1}
                aria-label="Go to previous page"
                className={cn(
                    baseButton,
                    buttonVariant,
                    (disabled || currentPage === 1) && "opacity-50 cursor-not-allowed"
                )}
            >
                <ChevronLeft size={16} />
            </button>

            {paginationItems.map((item, index) => {
                if (typeof item === "number") {
                    const isActive = item === currentPage;
                    return (
                        <button
                            key={`${item}-${index}`}
                            type="button"
                            onClick={() => handleChange(item)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                                baseButton,
                                buttonVariant,
                                isActive && activeVariant
                            )}
                        >
                            {item}
                        </button>
                    );
                }

                if (!showJump) {
                    return (
                        <span
                            key={`${item}-${index}`}
                            className={cn("text-neutral-400", sizeClasses[size])}
                            aria-hidden="true"
                        >
                            <MoreHorizontal size={16} />
                        </span>
                    );
                }

                const direction = item === "ellipsis-left" ? -1 : 1;

                return (
                    <button
                        key={`${item}-${index}`}
                        type="button"
                        onClick={() => handleChange(currentPage + direction * jumpSize)}
                        className={cn(baseButton, buttonVariant)}
                        aria-label={direction === -1 ? "Jump backward" : "Jump forward"}
                    >
                        <MoreHorizontal size={16} />
                    </button>
                );
            })}

            <button
                type="button"
                onClick={() => handleChange(currentPage + 1)}
                disabled={disabled || currentPage === safeTotal}
                aria-label="Go to next page"
                className={cn(
                    baseButton,
                    buttonVariant,
                    (disabled || currentPage === safeTotal) && "opacity-50 cursor-not-allowed"
                )}
            >
                <ChevronRight size={16} />
            </button>

            {showEdges && (
                <button
                    type="button"
                    onClick={() => handleChange(safeTotal)}
                    disabled={disabled || currentPage === safeTotal}
                    aria-label="Go to last page"
                    className={cn(
                        baseButton,
                        buttonVariant,
                        (disabled || currentPage === safeTotal) && "opacity-50 cursor-not-allowed"
                    )}
                >
                    <ChevronsRight size={16} />
                </button>
            )}
        </div>
    );
};

Pagination.displayName = "Pagination";
