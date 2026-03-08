import React, { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "../utils/cn";

export interface FileUploadProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange"> {
    label?: string;
    description?: string;
    helperText?: string;
    error?: string | boolean;
    success?: string | boolean;
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
    showFileList?: boolean;
    prompt?: string;
    subText?: string;
    onFilesChange?: (files: File[]) => void;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const formatBytes = (bytes: number) => {
    if (!Number.isFinite(bytes)) return "";
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
    const value = bytes / Math.pow(k, index);
    return `${value.toFixed(value >= 10 || index === 0 ? 0 : 1)} ${sizes[index]}`;
};

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
    (
        {
            className,
            label,
            description,
            helperText,
            error,
            success,
            size = "md",
            fullWidth = false,
            showFileList = true,
            prompt,
            subText,
            onFilesChange,
            onChange,
            disabled,
            id,
            accept,
            multiple,
            ...props
        },
        ref
    ) => {
        const [isDragging, setIsDragging] = useState(false);
        const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
        const dragCounter = useRef(0);
        const inputRef = useRef<HTMLInputElement | null>(null);

        const fieldId = id || `file-upload-${Math.random().toString(36).slice(2, 9)}`;
        const message =
            typeof error === "string"
                ? error
                : typeof success === "string"
                    ? success
                    : helperText;
        const messageId = message ? `${fieldId}-message` : undefined;

        const applyFiles = (files: File[]) => {
            setSelectedFiles(files);
            onFilesChange?.(files);
            if (inputRef.current && typeof DataTransfer !== "undefined") {
                const dataTransfer = new DataTransfer();
                files.forEach((file) => dataTransfer.items.add(file));
                inputRef.current.files = dataTransfer.files;
            }
        };

        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const files = event.target.files ? Array.from(event.target.files) : [];
            applyFiles(multiple ? files : files.slice(0, 1));
            onChange?.(event);
        };

        const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            event.stopPropagation();
            dragCounter.current += 1;
            if (!disabled) {
                setIsDragging(true);
            }
        };

        const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            event.stopPropagation();
            dragCounter.current -= 1;
            if (dragCounter.current <= 0) {
                setIsDragging(false);
            }
        };

        const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            event.stopPropagation();
        };

        const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            event.stopPropagation();
            dragCounter.current = 0;
            setIsDragging(false);

            if (disabled) return;

            const files = Array.from(event.dataTransfer.files || []);
            applyFiles(multiple ? files : files.slice(0, 1));
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLLabelElement>) => {
            if (disabled) return;
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                inputRef.current?.click();
            }
        };

        const removeFile = (index: number) => {
            const nextFiles = selectedFiles.filter((_, fileIndex) => fileIndex !== index);
            applyFiles(nextFiles);
        };

        const sizes = {
            sm: {
                padding: "p-4",
                icon: 18,
                iconBox: "w-9 h-9",
                title: "text-sm",
                subtitle: "text-xs",
            },
            md: {
                padding: "p-6",
                icon: 22,
                iconBox: "w-11 h-11",
                title: "text-sm",
                subtitle: "text-xs",
            },
            lg: {
                padding: "p-8",
                icon: 26,
                iconBox: "w-14 h-14",
                title: "text-base",
                subtitle: "text-sm",
            },
        };

        const dropzoneText =
            prompt || "Drop files here or click to upload";
        const dropzoneSubText =
            subText ||
            (multiple ? "You can upload multiple files." : "Upload a single file.");

        return (
            <div className={cn("flex flex-col gap-2", fullWidth ? "w-full" : "w-auto max-w-xl")}>
                {label && (
                    <label
                        htmlFor={fieldId}
                        className={cn(
                            "text-sm font-medium transition-colors duration-200 ml-1",
                            error ? "text-danger" : success ? "text-success" : "text-neutral-700"
                        )}
                    >
                        {label}
                    </label>
                )}

                {description && (
                    <p className="text-xs text-neutral-500 ml-1">{description}</p>
                )}

                <label
                    htmlFor={fieldId}
                    tabIndex={disabled ? -1 : 0}
                    onKeyDown={handleKeyDown}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    aria-disabled={disabled}
                    className={cn(
                        "relative border-2 border-dashed rounded-2xl transition-all duration-200 focus-visible:ring-4 focus-visible:ring-primary/10 outline-none",
                        "bg-neutral-50 border-neutral-200",
                        "hover:border-neutral-300 hover:bg-neutral-100/70",
                        sizes[size].padding,
                        isDragging && "border-primary bg-primary/5",
                        error && "border-danger bg-danger/5",
                        success && !error && "border-success bg-success/5",
                        disabled && "opacity-60 pointer-events-none",
                        className
                    )}
                >
                    <div className="flex flex-col items-center text-center gap-3">
                        <div
                            className={cn(
                                "rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-600",
                                sizes[size].iconBox,
                                (isDragging || success) && "bg-primary/10 text-primary",
                                error && "bg-danger/10 text-danger"
                            )}
                        >
                            <Upload size={sizes[size].icon} />
                        </div>
                        <div className="space-y-1">
                            <p className={cn("font-semibold text-neutral-900", sizes[size].title)}>
                                {dropzoneText}
                            </p>
                            <p className={cn("text-neutral-500", sizes[size].subtitle)}>
                                {dropzoneSubText}
                            </p>
                        </div>
                        {accept && (
                            <p className="text-[11px] font-medium text-neutral-400">
                                Accepted: {accept}
                            </p>
                        )}
                    </div>
                </label>

                <input
                    {...props}
                    ref={(node) => {
                        if (typeof ref === "function") {
                            ref(node);
                        } else if (ref) {
                            (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
                        }
                        inputRef.current = node;
                    }}
                    id={fieldId}
                    type="file"
                    disabled={disabled}
                    accept={accept}
                    multiple={multiple}
                    onChange={handleChange}
                    aria-invalid={Boolean(error)}
                    aria-describedby={messageId}
                    className="sr-only"
                />

                {showFileList && selectedFiles.length > 0 && (
                    <div className="space-y-2">
                        {selectedFiles.map((file, index) => (
                            <div
                                key={`${file.name}-${file.size}-${index}`}
                                className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-500">
                                        <FileText size={18} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold text-neutral-900">
                                            {file.name}
                                        </span>
                                        <span className="text-xs text-neutral-500">
                                            {formatBytes(file.size)}
                                        </span>
                                    </div>
                                </div>
                                {!disabled && (
                                    <button
                                        type="button"
                                        onClick={() => removeFile(index)}
                                        className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                                        aria-label={`Remove ${file.name}`}
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {message && (
                    <p
                        id={messageId}
                        className={cn(
                            "text-xs ml-1 transition-all duration-200",
                            error ? "text-danger" : success ? "text-success" : "text-neutral-500"
                        )}
                    >
                        {message}
                    </p>
                )}
            </div>
        );
    }
);

FileUpload.displayName = "FileUpload";
