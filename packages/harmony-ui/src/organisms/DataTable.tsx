import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";
import {
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    Search,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
} from "lucide-react";

export interface DataTableColumn<T> {
    header: string;
    accessor: keyof T | ((item: T) => React.ReactNode);
    className?: string;
    headerClassName?: string;
    sortable?: boolean;
    sortAccessor?: keyof T | ((item: T) => string | number | Date | null);
}

export interface DataTableProps<T> {
    data: T[];
    columns: DataTableColumn<T>[];
    title?: string;
    description?: string;
    selectable?: boolean;
    searchable?: boolean;
    searchPlaceholder?: string;
    searchKeys?: (keyof T)[];
    pageSize?: number;
    pageSizeOptions?: number[];
    showPagination?: boolean;
    rowActions?: (item: T) => React.ReactNode;
    showActions?: boolean;
    emptyState?: React.ReactNode;
    onSelectionChange?: (rows: T[]) => void;
    toolbarActions?: React.ReactNode;
}

type SortDirection = "asc" | "desc";

interface SortConfig {
    columnIndex: number;
    direction: SortDirection;
}

const compareValues = (a: unknown, b: unknown, collator: Intl.Collator) => {
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;

    const left = a instanceof Date ? a.getTime() : a;
    const right = b instanceof Date ? b.getTime() : b;

    if (typeof left === "number" && typeof right === "number") {
        return left - right;
    }

    return collator.compare(String(left), String(right));
};

export function DataTable<T extends { id: string | number }>({
    data,
    columns,
    title,
    description,
    selectable = false,
    searchable = true,
    searchPlaceholder = "Search...",
    searchKeys,
    pageSize = 8,
    pageSizeOptions,
    showPagination = true,
    rowActions,
    showActions = true,
    emptyState,
    onSelectionChange,
    toolbarActions,
}: DataTableProps<T>) {
    const [query, setQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(pageSize);
    const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
    const [selectedIds, setSelectedIds] = useState<Set<string | number>>(
        new Set()
    );

    const headerCheckboxRef = useRef<HTMLInputElement>(null);
    const collator = useMemo(
        () => new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }),
        []
    );

    useEffect(() => {
        setRowsPerPage(pageSize);
    }, [pageSize]);

    const resolvedSearchKeys = useMemo(() => {
        if (searchKeys && searchKeys.length > 0) {
            return searchKeys;
        }

        return columns
            .map((column) => column.accessor)
            .filter((accessor): accessor is keyof T => typeof accessor === "string");
    }, [columns, searchKeys]);

    const normalizedQuery = query.trim().toLowerCase();

    const filteredData = useMemo(() => {
        if (!searchable || !normalizedQuery) {
            return data;
        }

        return data.filter((item) => {
            const values =
                resolvedSearchKeys.length > 0
                    ? resolvedSearchKeys.map((key) => item[key])
                    : Object.values(item);

            return values.some((value) =>
                String(value ?? "").toLowerCase().includes(normalizedQuery)
            );
        });
    }, [data, normalizedQuery, resolvedSearchKeys, searchable]);

    const sortedData = useMemo(() => {
        if (!sortConfig) {
            return filteredData;
        }

        const column = columns[sortConfig.columnIndex];
        if (!column) {
            return filteredData;
        }

        const getSortValue = (item: T) => {
            if (column.sortAccessor) {
                return typeof column.sortAccessor === "function"
                    ? column.sortAccessor(item)
                    : item[column.sortAccessor];
            }

            if (typeof column.accessor === "string") {
                return item[column.accessor];
            }

            return null;
        };

        return [...filteredData]
            .map((item, index) => ({ item, index }))
            .sort((a, b) => {
                const result = compareValues(
                    getSortValue(a.item),
                    getSortValue(b.item),
                    collator
                );

                if (result === 0) {
                    return a.index - b.index;
                }

                return sortConfig.direction === "asc" ? result : -result;
            })
            .map(({ item }) => item);
    }, [columns, collator, filteredData, sortConfig]);

    const safeRowsPerPage = Math.max(1, rowsPerPage);
    const totalResults = sortedData.length;
    const totalPages = showPagination
        ? Math.max(1, Math.ceil(totalResults / safeRowsPerPage))
        : 1;

    useEffect(() => {
        setCurrentPage(1);
    }, [normalizedQuery, safeRowsPerPage]);

    useEffect(() => {
        setCurrentPage((prev) => Math.min(prev, totalPages));
    }, [totalPages]);

    useEffect(() => {
        setSelectedIds((prev) => {
            const validIds = new Set(data.map((item) => item.id));
            const next = new Set<string | number>();
            prev.forEach((id) => {
                if (validIds.has(id)) {
                    next.add(id);
                }
            });
            return next;
        });
    }, [data]);

    useEffect(() => {
        if (!onSelectionChange) return;
        const selectedRows = data.filter((row) => selectedIds.has(row.id));
        onSelectionChange(selectedRows);
    }, [data, onSelectionChange, selectedIds]);

    const pagedData = showPagination
        ? sortedData.slice(
            (currentPage - 1) * safeRowsPerPage,
            currentPage * safeRowsPerPage
        )
        : sortedData;

    const visibleIds = pagedData.map((item) => item.id);
    const allVisibleSelected =
        visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
    const someVisibleSelected = visibleIds.some((id) => selectedIds.has(id));

    useEffect(() => {
        if (!selectable || !headerCheckboxRef.current) return;
        headerCheckboxRef.current.indeterminate =
            someVisibleSelected && !allVisibleSelected;
    }, [allVisibleSelected, selectable, someVisibleSelected]);

    const toggleSelectAll = () => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (allVisibleSelected) {
                visibleIds.forEach((id) => next.delete(id));
            } else {
                visibleIds.forEach((id) => next.add(id));
            }
            return next;
        });
    };

    const toggleRow = (id: string | number) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const showToolbar = Boolean(
        title || description || searchable || toolbarActions
    );
    const showActionColumn = Boolean(rowActions) || showActions;
    const emptyContent =
        emptyState ?? (
            <div className="text-sm text-neutral-500 py-10 text-center">
                No results found.
            </div>
        );

    const pageItems = useMemo(() => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, index) => index + 1);
        }

        const items: Array<number | "ellipsis"> = [];
        const leftBound = Math.max(2, currentPage - 1);
        const rightBound = Math.min(totalPages - 1, currentPage + 1);

        items.push(1);

        if (leftBound > 2) {
            items.push("ellipsis");
        }

        for (let page = leftBound; page <= rightBound; page += 1) {
            items.push(page);
        }

        if (rightBound < totalPages - 1) {
            items.push("ellipsis");
        }

        items.push(totalPages);
        return items;
    }, [currentPage, totalPages]);

    const startRow =
        totalResults === 0 ? 0 : (currentPage - 1) * safeRowsPerPage + 1;
    const endRow = totalResults === 0 ? 0 : Math.min(currentPage * safeRowsPerPage, totalResults);

    const resolvedPageSizeOptions = useMemo(() => {
        if (!pageSizeOptions || pageSizeOptions.length === 0) {
            return [];
        }

        const uniqueOptions = Array.from(new Set([...pageSizeOptions, pageSize]));
        return uniqueOptions.sort((a, b) => a - b);
    }, [pageSize, pageSizeOptions]);

    return (
        <div className="bg-white dark:bg-neutral-50 rounded-[32px] border border-neutral-200 dark:border-neutral-200 overflow-hidden shadow-sm">
            {showToolbar && (
                <div className="p-8 border-b border-neutral-100 flex items-center justify-between flex-wrap gap-4">
                    <div className="space-y-1">
                        {title && (
                            <h3 className="text-2xl font-black text-neutral-900 tracking-tighter italic uppercase">
                                {title}
                            </h3>
                        )}
                        {description && (
                            <p className="text-neutral-500 font-medium">{description}</p>
                        )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        {searchable && (
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={searchPlaceholder}
                                    aria-label="Search table"
                                    className="pl-10 pr-4 py-2 bg-neutral-100 dark:bg-neutral-100/50 rounded-xl text-sm font-medium border-transparent focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-w-[240px]"
                                />
                            </div>
                        )}
                        {toolbarActions}
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-neutral-50/50 dark:bg-neutral-100/30">
                            {selectable && (
                                <th className="p-5 border-b border-neutral-100 w-10">
                                    <input
                                        ref={headerCheckboxRef}
                                        type="checkbox"
                                        checked={allVisibleSelected}
                                        onChange={toggleSelectAll}
                                        aria-label="Select all rows"
                                        className="rounded-md border-neutral-300 text-primary focus:ring-primary"
                                    />
                                </th>
                            )}
                            {columns.map((col, idx) => {
                                const isSortable =
                                    Boolean(col.sortable) &&
                                    (Boolean(col.sortAccessor) ||
                                        typeof col.accessor === "string");
                                const isActiveSort = sortConfig?.columnIndex === idx;
                                const sortDirection = isActiveSort ? sortConfig?.direction : null;
                                const sortIndicator = !isSortable ? null : sortDirection === "asc" ? (
                                    <ArrowUp className="w-4 h-4" />
                                ) : sortDirection === "desc" ? (
                                    <ArrowDown className="w-4 h-4" />
                                ) : (
                                    <ArrowUpDown className="w-4 h-4" />
                                );

                                const handleSort = () => {
                                    if (!isSortable) return;
                                    setSortConfig((prev) => {
                                        if (!prev || prev.columnIndex !== idx) {
                                            return { columnIndex: idx, direction: "asc" };
                                        }
                                        if (prev.direction === "asc") {
                                            return { columnIndex: idx, direction: "desc" };
                                        }
                                        return null;
                                    });
                                };

                                return (
                                    <th
                                        key={idx}
                                        aria-sort={
                                            isActiveSort
                                                ? sortConfig?.direction === "asc"
                                                    ? "ascending"
                                                    : "descending"
                                                : "none"
                                        }
                                        className={cn(
                                            "p-5 text-xs font-black uppercase tracking-widest text-neutral-400 border-b border-neutral-100",
                                            col.headerClassName ?? col.className,
                                            isSortable && "cursor-pointer select-none"
                                        )}
                                    >
                                        {isSortable ? (
                                            <button
                                                type="button"
                                                onClick={handleSort}
                                                className="inline-flex items-center gap-2 hover:text-neutral-600 transition-colors"
                                            >
                                                <span>{col.header}</span>
                                                {sortIndicator}
                                            </button>
                                        ) : (
                                            col.header
                                        )}
                                    </th>
                                );
                            })}
                            {showActionColumn && (
                                <th className="p-5 border-b border-neutral-100 w-10" />
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        {pagedData.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={
                                        columns.length +
                                        (selectable ? 1 : 0) +
                                        (showActionColumn ? 1 : 0)
                                    }
                                    className="p-10"
                                >
                                    {emptyContent}
                                </td>
                            </tr>
                        ) : (
                            pagedData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-neutral-50/50 dark:hover:bg-neutral-100/20 transition-colors group"
                                >
                                    {selectable && (
                                        <td className="p-5">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.has(item.id)}
                                                onChange={() => toggleRow(item.id)}
                                                aria-label={`Select row ${item.id}`}
                                                className="rounded-md border-neutral-300 text-primary focus:ring-primary shadow-sm"
                                            />
                                        </td>
                                    )}
                                    {columns.map((col, colIdx) => (
                                        <td
                                            key={colIdx}
                                            className={cn(
                                                "p-5 text-sm font-medium text-neutral-600",
                                                col.className
                                            )}
                                        >
                                            {typeof col.accessor === "function"
                                                ? col.accessor(item)
                                                : (item[col.accessor] as React.ReactNode)}
                                        </td>
                                    ))}
                                    {showActionColumn && (
                                        <td className="p-5 text-right">
                                            {rowActions ? (
                                                rowActions(item)
                                            ) : (
                                                <button
                                                    type="button"
                                                    aria-label="Row actions"
                                                    className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-400 hover:text-neutral-900 transition-all opacity-0 group-hover:opacity-100"
                                                >
                                                    <MoreHorizontal size={18} />
                                                </button>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showPagination && (
                <div className="p-6 bg-neutral-50/50 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 text-sm font-bold text-neutral-400 flex-wrap">
                        <span>
                            Showing <span className="text-neutral-900">{startRow}</span> to{" "}
                            <span className="text-neutral-900">{endRow}</span> of{" "}
                            <span className="text-neutral-900">{totalResults}</span>{" "}
                            results
                        </span>
                        {resolvedPageSizeOptions.length > 0 && (
                            <label className="flex items-center gap-2 text-neutral-500 font-medium">
                                Rows per page
                                <select
                                    className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-sm font-medium text-neutral-700 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none"
                                    value={rowsPerPage}
                                    onChange={(event) =>
                                        setRowsPerPage(Number(event.target.value))
                                    }
                                >
                                    {resolvedPageSizeOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-black text-neutral-500 hover:bg-neutral-100 disabled:opacity-50 transition-all"
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft size={16} /> Previous
                        </button>
                        <div className="flex items-center gap-1">
                            {pageItems.map((item, index) =>
                                item === "ellipsis" ? (
                                    <span
                                        key={`ellipsis-${index}`}
                                        className="w-9 h-9 flex items-center justify-center text-neutral-400"
                                    >
                                        ...
                                    </span>
                                ) : (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setCurrentPage(item)}
                                        className={cn(
                                            "w-9 h-9 flex items-center justify-center rounded-xl text-sm font-black transition-all",
                                            item === currentPage
                                                ? "bg-neutral-900 text-neutral-50 shadow-lg shadow-neutral-900/10"
                                                : "text-neutral-500 hover:bg-neutral-100"
                                        )}
                                    >
                                        {item}
                                    </button>
                                )
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                            }
                            className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-black text-neutral-900 hover:bg-neutral-100 transition-all disabled:opacity-50"
                            disabled={currentPage === totalPages}
                        >
                            Next <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
