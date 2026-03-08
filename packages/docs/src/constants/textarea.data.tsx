import { Textarea } from "harmony-react-ui";

export const textareaExamples = [
  {
    title: "Basic",
    description: "Standard multi-line input with helper text.",
    code: `import { Textarea } from "harmony-react-ui";

export default function BasicTextarea() {
  return (
    <Textarea
      label="Project Notes"
      placeholder="Summarize the sprint plan..."
      helperText="Write a short summary for the team."
    />
  );
}`,
    children: (
      <div className="w-full max-w-md">
        <Textarea
          label="Project Notes"
          placeholder="Summarize the sprint plan..."
          helperText="Write a short summary for the team."
        />
      </div>
    )
  },
  {
    title: "Sizes",
    description: "Small, medium, and large textareas.",
    code: `import { Textarea } from "harmony-react-ui";

export default function TextareaSizes() {
  return (
    <div className="space-y-6">
      <Textarea size="sm" label="Small" placeholder="Short feedback..." />
      <Textarea size="md" label="Medium" placeholder="Leave a note..." />
      <Textarea size="lg" label="Large" placeholder="Add more detail..." />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-md">
        <Textarea size="sm" label="Small" placeholder="Short feedback..." />
        <Textarea size="md" label="Medium" placeholder="Leave a note..." />
        <Textarea size="lg" label="Large" placeholder="Add more detail..." />
      </div>
    )
  },
  {
    title: "States",
    description: "Validation and disabled states.",
    code: `import { Textarea } from "harmony-react-ui";

export default function TextareaStates() {
  return (
    <div className="space-y-6">
      <Textarea label="Approved" placeholder="Add optional notes..." success="Looks good." />
      <Textarea label="Needs Review" placeholder="Explain the issue..." error="Please add more details." />
      <Textarea label="Disabled" placeholder="Disabled input" disabled />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-md">
        <Textarea label="Approved" placeholder="Add optional notes..." success="Looks good." />
        <Textarea label="Needs Review" placeholder="Explain the issue..." error="Please add more details." />
        <Textarea label="Disabled" placeholder="Disabled input" disabled />
      </div>
    )
  }
];

export const textareaProps = [
  { prop: "variant", type: "'default' | 'filled'", default: "'default'", description: "Visual style variant." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Padding and font size." },
  { prop: "label", type: "string", default: "undefined", description: "Label above the field." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting text under label." },
  { prop: "helperText", type: "string", default: "undefined", description: "Helper text below the textarea." },
  { prop: "placeholder", type: "string", default: "undefined", description: "Placeholder text." },
  { prop: "error", type: "string | boolean", default: "undefined", description: "Error message or state." },
  { prop: "success", type: "string | boolean", default: "undefined", description: "Success message or state." },
  { prop: "rows", type: "number", default: "4", description: "Number of visible text rows." },
  { prop: "fullWidth", type: "boolean", default: "false", description: "Stretch to full container width." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled value." },
  { prop: "defaultValue", type: "string", default: "undefined", description: "Uncontrolled default value." },
  { prop: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Callback when value changes." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable the field." },
];
