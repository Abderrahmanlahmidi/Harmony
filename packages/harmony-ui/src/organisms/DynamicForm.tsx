import React, { useEffect, useMemo, useState } from "react";
import { Input } from "../atoms/Input";
import { Textarea } from "../atoms/Textarea";
import { Checkbox, CheckboxGroup } from "../atoms/Checkbox";
import { Radio, RadioGroup } from "../atoms/Radio";
import { Toggle } from "../atoms/Toggle";
import { Button } from "../atoms/Button";
import { cn } from "../utils/cn";
import { ChevronDown } from "lucide-react";

export type FormFieldOption = {
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
};

export type FormFieldBase = {
    name: string;
    label: string;
    description?: string;
    helperText?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    className?: string;
    error?: string;
    validate?: (value: any, values: Record<string, any>) => string | undefined;
};

export type TextField = FormFieldBase & {
    type: "text" | "email" | "password" | "number" | "tel" | "url" | "search";
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
};

export type TextareaField = FormFieldBase & {
    type: "textarea";
    rows?: number;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
};

export type SelectField = FormFieldBase & {
    type: "select";
    options: FormFieldOption[];
    size?: "sm" | "md" | "lg";
    variant?: "default" | "filled";
    startIcon?: React.ReactNode;
};

export type RadioField = FormFieldBase & {
    type: "radio";
    options: FormFieldOption[];
    size?: "sm" | "md" | "lg";
};

export type CheckboxField = FormFieldBase & {
    type: "checkbox";
};

export type CheckboxGroupField = FormFieldBase & {
    type: "checkbox-group";
    options: FormFieldOption[];
};

export type ToggleField = FormFieldBase & {
    type: "toggle";
    size?: "sm" | "md" | "lg";
};

export type FormField =
    | TextField
    | TextareaField
    | SelectField
    | RadioField
    | CheckboxField
    | CheckboxGroupField
    | ToggleField;

export interface DynamicFormProps {
    title?: string;
    description?: string;
    fields: FormField[];
    defaultValues?: Record<string, any>;
    columns?: 1 | 2;
    submitLabel?: string;
    resetLabel?: string;
    showReset?: boolean;
    loading?: boolean;
    className?: string;
    actions?: React.ReactNode;
    onSubmit?: (values: Record<string, any>) => void | Promise<void>;
    onReset?: () => void;
    onChange?: (values: Record<string, any>) => void;
}

const buildInitialValues = (fields: FormField[], defaults?: Record<string, any>) => {
    const values: Record<string, any> = { ...(defaults || {}) };

    fields.forEach((field) => {
        if (values[field.name] !== undefined) {
            return;
        }

        if (field.type === "checkbox" || field.type === "toggle") {
            values[field.name] = false;
            return;
        }

        if (field.type === "checkbox-group") {
            values[field.name] = [];
            return;
        }

        if (field.type === "radio") {
            values[field.name] = field.options[0]?.value ?? "";
            return;
        }

        if (field.type === "select") {
            values[field.name] = field.placeholder ? "" : field.options[0]?.value ?? "";
            return;
        }

        values[field.name] = "";
    });

    return values;
};

export const DynamicForm: React.FC<DynamicFormProps> = ({
    title,
    description,
    fields,
    defaultValues,
    columns = 1,
    submitLabel = "Submit",
    resetLabel = "Reset",
    showReset = false,
    loading = false,
    className,
    actions,
    onSubmit,
    onReset,
    onChange,
}) => {
    const initialValues = useMemo(
        () => buildInitialValues(fields, defaultValues),
        [fields, defaultValues]
    );

    const [values, setValues] = useState<Record<string, any>>(initialValues);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        setValues(initialValues);
        setErrors({});
    }, [initialValues]);

    const formatLabel = (field: FormFieldBase) =>
        field.required ? `${field.label} *` : field.label;

    const validateField = (
        field: FormField,
        value: any,
        currentValues: Record<string, any>
    ) => {
        if (field.required) {
            const isEmpty =
                value === undefined ||
                value === null ||
                value === "" ||
                (Array.isArray(value) && value.length === 0) ||
                ((field.type === "checkbox" || field.type === "toggle") && !value);

            if (isEmpty) {
                return `${field.label} is required`;
            }
        }

        if (field.validate) {
            return field.validate(value, currentValues);
        }

        return undefined;
    };

    const updateField = (name: string, value: any) => {
        const nextValues = { ...values, [name]: value };
        setValues(nextValues);
        onChange?.(nextValues);

        if (errors[name]) {
            const field = fields.find((item) => item.name === name);
            if (field) {
                const nextError = validateField(field, value, nextValues);
                setErrors((prev) => ({ ...prev, [name]: nextError || "" }));
            }
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: Record<string, string> = {};

        fields.forEach((field) => {
            const value = values[field.name];
            const fieldError = field.error || validateField(field, value, values);
            if (fieldError) {
                nextErrors[field.name] = fieldError;
            }
        });

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length === 0) {
            await onSubmit?.(values);
        }
    };

    const handleReset = () => {
        setValues(initialValues);
        setErrors({});
        onReset?.();
    };

    const renderSelectField = (field: SelectField) => {
        const value = values[field.name] ?? "";
        const error = errors[field.name] || field.error;
        const sizeClasses = {
            sm: "px-3 py-2 text-sm h-10",
            md: "px-4 py-2.5 text-base h-11",
            lg: "px-5 py-3 text-lg h-12",
        };

        return (
            <div className="flex flex-col gap-1.5">
                <label className={cn("text-sm font-medium ml-1", error ? "text-danger" : "text-neutral-700 dark:text-neutral-700")}>
                    {formatLabel(field)}
                </label>
                {field.description && (
                    <p className="text-xs text-neutral-500 ml-1">{field.description}</p>
                )}
                <div
                    className={cn(
                        "relative flex items-center rounded-xl border-2 transition-all duration-200",
                        field.variant === "filled"
                            ? "bg-neutral-50 dark:bg-neutral-100 border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-200"
                            : "bg-white dark:bg-neutral-50 border-neutral-200 dark:border-neutral-200",
                        error
                            ? "border-danger focus-within:ring-4 focus-within:ring-danger/10"
                            : "focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10",
                        field.disabled && "opacity-50 pointer-events-none"
                    )}
                >
                    {field.startIcon && (
                        <div className="absolute left-3 flex items-center justify-center text-neutral-400">
                            {field.startIcon}
                        </div>
                    )}
                    <select
                        value={value}
                        onChange={(event) => updateField(field.name, event.target.value)}
                        disabled={field.disabled}
                        className={cn(
                            "w-full appearance-none bg-transparent border-none outline-none text-neutral-900 dark:text-neutral-900",
                            sizeClasses[field.size || "md"],
                            "pr-10",
                            field.startIcon && "pl-10"
                        )}
                    >
                        {field.placeholder && (
                            <option value="" disabled>
                                {field.placeholder}
                            </option>
                        )}
                        {field.options.map((option) => (
                            <option key={option.value} value={option.value} disabled={option.disabled}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 h-4 w-4 text-neutral-400" />
                </div>
                {(field.helperText || error) && (
                    <p className={cn("text-xs ml-1", error ? "text-danger" : "text-neutral-500")}>
                        {error || field.helperText}
                    </p>
                )}
            </div>
        );
    };

    const renderField = (field: FormField) => {
        const error = errors[field.name] || field.error;
        const helperText = field.helperText || field.description;

        switch (field.type) {
            case "textarea":
                return (
                    <Textarea
                        label={formatLabel(field)}
                        description={field.description}
                        helperText={field.helperText}
                        placeholder={field.placeholder}
                        disabled={field.disabled}
                        rows={field.rows}
                        size={field.size}
                        variant={field.variant}
                        fullWidth
                        error={error}
                        onValueChange={(value) => updateField(field.name, value)}
                        value={values[field.name]}
                    />
                );

            case "select":
                return renderSelectField(field);

            case "radio":
                return (
                    <div className="space-y-2">
                        <RadioGroup label={formatLabel(field)} error={error}>
                            {field.options.map((option) => (
                                <Radio
                                    key={option.value}
                                    name={field.name}
                                    size={field.size}
                                    label={option.label}
                                    description={option.description}
                                    checked={values[field.name] === option.value}
                                    disabled={field.disabled || option.disabled}
                                    onChange={() => updateField(field.name, option.value)}
                                />
                            ))}
                        </RadioGroup>
                        {helperText && !error && (
                            <p className="text-xs text-neutral-500 ml-1">{helperText}</p>
                        )}
                    </div>
                );

            case "checkbox-group":
                return (
                    <div className="space-y-2">
                        <CheckboxGroup label={formatLabel(field)} error={error}>
                            {field.options.map((option) => {
                                const currentValues = values[field.name] || [];
                                const isChecked = currentValues.includes(option.value);

                                return (
                                    <Checkbox
                                        key={option.value}
                                        label={option.label}
                                        description={option.description}
                                        checked={isChecked}
                                        disabled={field.disabled || option.disabled}
                                        onChange={() => {
                                            const nextValues = isChecked
                                                ? currentValues.filter((item: string) => item !== option.value)
                                                : [...currentValues, option.value];
                                            updateField(field.name, nextValues);
                                        }}
                                    />
                                );
                            })}
                        </CheckboxGroup>
                        {helperText && !error && (
                            <p className="text-xs text-neutral-500 ml-1">{helperText}</p>
                        )}
                    </div>
                );

            case "checkbox":
                return (
                    <div className="space-y-2">
                        <Checkbox
                            label={formatLabel(field)}
                            description={field.description}
                            checked={!!values[field.name]}
                            disabled={field.disabled}
                            error={error}
                            onChange={(event) => updateField(field.name, event.target.checked)}
                        />
                        {field.helperText && !error && (
                            <p className="text-xs text-neutral-500 ml-1">{field.helperText}</p>
                        )}
                    </div>
                );

            case "toggle":
                return (
                    <div className="space-y-2">
                        <Toggle
                            label={formatLabel(field)}
                            description={field.description}
                            size={field.size}
                            checked={!!values[field.name]}
                            disabled={field.disabled}
                            error={error}
                            onChange={(event) => updateField(field.name, event.target.checked)}
                        />
                        {field.helperText && !error && (
                            <p className="text-xs text-neutral-500 ml-1">{field.helperText}</p>
                        )}
                    </div>
                );

            default:
                return (
                    <Input
                        label={formatLabel(field)}
                        helperText={helperText}
                        placeholder={field.placeholder}
                        disabled={field.disabled}
                        size={field.size}
                        variant={field.variant}
                        startIcon={field.startIcon}
                        endIcon={field.endIcon}
                        fullWidth
                        type={field.type}
                        error={error}
                        value={values[field.name]}
                        onChange={(event) => updateField(field.name, event.target.value)}
                    />
                );
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={cn(
                "rounded-3xl border border-neutral-200 bg-neutral-50 p-8 shadow-sm space-y-8",
                className
            )}
        >
            {(title || description) && (
                <div className="space-y-2">
                    {title && (
                        <h3 className="text-2xl font-black text-neutral-900 tracking-tight">
                            {title}
                        </h3>
                    )}
                    {description && (
                        <p className="text-sm text-neutral-600">{description}</p>
                    )}
                </div>
            )}

            <div
                className={cn(
                    "grid gap-6",
                    columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                )}
            >
                {fields.map((field) => (
                    <div
                        key={field.name}
                        className={cn(
                            field.fullWidth && columns === 2 && "md:col-span-2",
                            field.className
                        )}
                    >
                        {renderField(field)}
                    </div>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">{actions}</div>
                <div className="flex items-center gap-3">
                    {showReset && (
                        <Button type="button" variant="outline" onClick={handleReset}>
                            {resetLabel}
                        </Button>
                    )}
                    <Button type="submit" isLoading={loading}>
                        {submitLabel}
                    </Button>
                </div>
            </div>
        </form>
    );
};

DynamicForm.displayName = "DynamicForm";
