import { Building2, Mail, User, Layers, Briefcase, MessageSquare, ShieldCheck } from "lucide-react";

const emailValidator = (value: string) =>
  /\S+@\S+\.\S+/.test(value) ? undefined : "Enter a valid email";

export const formExamples = [
  {
    title: "Workspace Onboarding",
    description: "Collect company details, goals, and primary focus in one flow.",
    code: `import { DynamicForm } from "harmony-react-ui";

const fields = [
  { name: "fullName", label: "Full name", type: "text", required: true },
  { name: "workEmail", label: "Work email", type: "email", required: true },
  { name: "company", label: "Company", type: "text" },
  { name: "teamSize", label: "Team size", type: "select", options: [...] },
  { name: "projectType", label: "Project focus", type: "radio", options: [...] },
  { name: "goals", label: "Goals", type: "textarea", fullWidth: true },
  { name: "updates", label: "Product updates", type: "toggle" }
];

<DynamicForm
  title="Workspace Onboarding"
  description="Tell us about your team and project goals."
  fields={fields}
  columns={2}
  submitLabel="Create Workspace"
  showReset
/>;`,
    formProps: {
      title: "Workspace Onboarding",
      description: "Tell us about your team and project goals.",
      submitLabel: "Create Workspace",
      resetLabel: "Clear",
      showReset: true,
      columns: 2,
      fields: [
        {
          name: "fullName",
          label: "Full name",
          placeholder: "Jane Doe",
          type: "text" as const,
          required: true,
          startIcon: <User size={16} />,
        },
        {
          name: "workEmail",
          label: "Work email",
          placeholder: "jane@company.com",
          type: "email" as const,
          required: true,
          startIcon: <Mail size={16} />,
          validate: emailValidator,
        },
        {
          name: "company",
          label: "Company",
          placeholder: "Acme Inc.",
          type: "text" as const,
          startIcon: <Building2 size={16} />,
        },
        {
          name: "teamSize",
          label: "Team size",
          placeholder: "Select size",
          type: "select" as const,
          options: [
            { label: "1-5", value: "1-5" },
            { label: "6-20", value: "6-20" },
            { label: "21-50", value: "21-50" },
            { label: "50+", value: "50+" },
          ],
        },
        {
          name: "projectType",
          label: "Project focus",
          type: "radio" as const,
          fullWidth: true,
          options: [
            { label: "Design system", value: "design" },
            { label: "Product UI", value: "product" },
            { label: "Marketing site", value: "marketing" },
            { label: "Analytics dashboard", value: "analytics" },
          ],
        },
        {
          name: "goals",
          label: "Goals",
          placeholder: "Share goals, timelines, and constraints...",
          type: "textarea" as const,
          fullWidth: true,
          rows: 4,
          required: true,
        },
        {
          name: "updates",
          label: "Product updates",
          description: "Receive curated Harmony UI updates.",
          type: "toggle" as const,
          fullWidth: true,
        },
      ],
      defaultValues: {
        teamSize: "6-20",
        projectType: "design",
        updates: true,
      },
    },
  },
  {
    title: "Support Request",
    description: "A focused form for quick support submissions.",
    code: `const fields = [
  { name: "subject", label: "Subject", type: "text" },
  { name: "category", label: "Category", type: "select", options: [...] },
  { name: "priority", label: "Priority", type: "radio", options: [...] },
  { name: "details", label: "Details", type: "textarea" },
  { name: "privacy", label: "I accept the privacy policy", type: "checkbox" }
];

<DynamicForm
  title="Support Request"
  description="We usually respond within one business day."
  fields={fields}
  submitLabel="Send Request"
/>;`,
    formProps: {
      title: "Support Request",
      description: "We usually respond within one business day.",
      submitLabel: "Send Request",
      columns: 1,
      fields: [
        {
          name: "subject",
          label: "Subject",
          placeholder: "Issue with billing portal",
          type: "text" as const,
          required: true,
          startIcon: <MessageSquare size={16} />,
        },
        {
          name: "category",
          label: "Category",
          type: "select" as const,
          placeholder: "Choose category",
          options: [
            { label: "Bug", value: "bug" },
            { label: "Billing", value: "billing" },
            { label: "Feature request", value: "feature" },
            { label: "Other", value: "other" },
          ],
        },
        {
          name: "priority",
          label: "Priority",
          type: "radio" as const,
          options: [
            { label: "Low", value: "low" },
            { label: "Normal", value: "normal" },
            { label: "High", value: "high" },
          ],
        },
        {
          name: "department",
          label: "Team",
          type: "select" as const,
          options: [
            { label: "Design", value: "design" },
            { label: "Engineering", value: "engineering" },
            { label: "Marketing", value: "marketing" },
          ],
          startIcon: <Briefcase size={16} />,
        },
        {
          name: "details",
          label: "Details",
          placeholder: "Describe the issue and include any helpful links.",
          type: "textarea" as const,
          rows: 5,
          required: true,
          fullWidth: true,
        },
        {
          name: "privacy",
          label: "I accept the privacy policy",
          description: "Required to process your request.",
          type: "checkbox" as const,
          required: true,
          fullWidth: true,
        },
      ],
      defaultValues: {
        priority: "normal",
        category: "feature",
      },
      actions: (
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 font-semibold">
          <ShieldCheck size={14} />
          Secure submission
        </div>
      ),
    },
  },
];

export const formProps = [
  {
    prop: "title",
    type: "string",
    default: "undefined",
    description: "Form headline displayed above the fields.",
  },
  {
    prop: "description",
    type: "string",
    default: "undefined",
    description: "Supporting description text under the title.",
  },
  {
    prop: "fields",
    type: "FormField[]",
    default: "-",
    description: "Configuration for each input, including type, label, and options.",
  },
  {
    prop: "defaultValues",
    type: "Record<string, any>",
    default: "{}",
    description: "Initial values for the form inputs.",
  },
  {
    prop: "columns",
    type: "1 | 2",
    default: "1",
    description: "Layout columns for the fields grid.",
  },
  {
    prop: "submitLabel",
    type: "string",
    default: "'Submit'",
    description: "Label for the submit button.",
  },
  {
    prop: "resetLabel",
    type: "string",
    default: "'Reset'",
    description: "Label for the reset button when enabled.",
  },
  {
    prop: "showReset",
    type: "boolean",
    default: "false",
    description: "Show a reset button next to the submit action.",
  },
  {
    prop: "loading",
    type: "boolean",
    default: "false",
    description: "Display a loading spinner on the submit button.",
  },
  {
    prop: "actions",
    type: "React.ReactNode",
    default: "undefined",
    description: "Custom content displayed beside the action buttons.",
  },
  {
    prop: "className",
    type: "string",
    default: "undefined",
    description: "Additional classes for the form container.",
  },
  {
    prop: "onSubmit",
    type: "(values: Record<string, any>) => void | Promise<void>",
    default: "undefined",
    description: "Callback fired when the form validates and submits.",
  },
  {
    prop: "onReset",
    type: "() => void",
    default: "undefined",
    description: "Callback fired after the reset action.",
  },
  {
    prop: "onChange",
    type: "(values: Record<string, any>) => void",
    default: "undefined",
    description: "Callback fired when any field value changes.",
  },
];

export const formFieldProps = [
  {
    prop: "type",
    type: "'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'checkbox-group' | 'toggle'",
    default: "-",
    description: "Defines the field component that will render.",
  },
  {
    prop: "name",
    type: "string",
    default: "-",
    description: "Unique key used to store the field value.",
  },
  {
    prop: "label",
    type: "string",
    default: "-",
    description: "Label displayed for the field.",
  },
  {
    prop: "description",
    type: "string",
    default: "undefined",
    description: "Optional description shown under the label.",
  },
  {
    prop: "helperText",
    type: "string",
    default: "undefined",
    description: "Supporting helper text displayed below the field.",
  },
  {
    prop: "placeholder",
    type: "string",
    default: "undefined",
    description: "Placeholder text for inputs and selects.",
  },
  {
    prop: "startIcon",
    type: "React.ReactNode",
    default: "undefined",
    description: "Leading icon for input and select fields.",
  },
  {
    prop: "endIcon",
    type: "React.ReactNode",
    default: "undefined",
    description: "Trailing icon for text inputs.",
  },
  {
    prop: "required",
    type: "boolean",
    default: "false",
    description: "Marks the field as required and validates for a value.",
  },
  {
    prop: "disabled",
    type: "boolean",
    default: "false",
    description: "Disable the field and prevent user input.",
  },
  {
    prop: "error",
    type: "string",
    default: "undefined",
    description: "Static error message shown for the field.",
  },
  {
    prop: "options",
    type: "FormFieldOption[]",
    default: "undefined",
    description: "Options for select, radio, and checkbox-group fields.",
  },
  {
    prop: "rows",
    type: "number",
    default: "4",
    description: "Rows for textarea fields.",
  },
  {
    prop: "size",
    type: "'sm' | 'md' | 'lg'",
    default: "'md'",
    description: "Size for input, textarea, radio, and toggle components.",
  },
  {
    prop: "variant",
    type: "'default' | 'filled'",
    default: "'default'",
    description: "Visual style for input, textarea, and select fields.",
  },
  {
    prop: "fullWidth",
    type: "boolean",
    default: "false",
    description: "Spans both columns when the form uses a two-column layout.",
  },
  {
    prop: "className",
    type: "string",
    default: "undefined",
    description: "Additional classes applied to the field wrapper.",
  },
  {
    prop: "validate",
    type: "(value: any, values: Record<string, any>) => string | undefined",
    default: "undefined",
    description: "Custom validation function that returns an error message.",
  },
];
