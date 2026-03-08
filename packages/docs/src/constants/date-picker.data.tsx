import { Calendar } from "lucide-react";
import { DatePicker } from "harmony-react-ui";

export const datePickerExamples = [
  {
    title: "Basic",
    description: "Standard date input with helper text.",
    code: `import { DatePicker } from "harmony-react-ui";

export default function BasicDatePicker() {
  return (
    <DatePicker
      label="Launch Date"
      helperText="Select the planned release date."
    />
  );
}`,
    children: (
      <div className="w-full max-w-sm">
        <DatePicker
          label="Launch Date"
          helperText="Select the planned release date."
        />
      </div>
    )
  },
  {
    title: "With Range",
    description: "Limit selection using min and max dates.",
    code: `import { DatePicker } from "harmony-react-ui";

export default function RangeDatePicker() {
  return (
    <DatePicker
      label="Subscription Renewal"
      description="Pick a date within the quarter."
      min="2026-01-01"
      max="2026-03-31"
    />
  );
}`,
    children: (
      <div className="w-full max-w-sm">
        <DatePicker
          label="Subscription Renewal"
          description="Pick a date within the quarter."
          min="2026-01-01"
          max="2026-03-31"
        />
      </div>
    )
  },
  {
    title: "States",
    description: "Show validation and custom icons.",
    code: `import { DatePicker } from "harmony-react-ui";
import { Calendar } from "lucide-react";

export default function DatePickerStates() {
  return (
    <div className="space-y-6">
      <DatePicker
        label="Approved Date"
        success="Looks good."
        startIcon={<Calendar size={18} />}
      />
      <DatePicker
        label="Missing Date"
        error="Please select a date."
        startIcon={<Calendar size={18} />}
      />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-sm">
        <DatePicker
          label="Approved Date"
          success="Looks good."
          startIcon={<Calendar size={18} />}
        />
        <DatePicker
          label="Missing Date"
          error="Please select a date."
          startIcon={<Calendar size={18} />}
        />
      </div>
    )
  }
];

export const datePickerProps = [
  { prop: "variant", type: "'default' | 'filled'", default: "'default'", description: "Visual style variant." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Height and padding." },
  { prop: "label", type: "string", default: "undefined", description: "Label above the field." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting text under label." },
  { prop: "helperText", type: "string", default: "undefined", description: "Helper text below the input." },
  { prop: "error", type: "string | boolean", default: "undefined", description: "Error message or state." },
  { prop: "success", type: "string | boolean", default: "undefined", description: "Success message or state." },
  { prop: "startIcon", type: "React.ReactNode", default: "undefined", description: "Icon on the left side." },
  { prop: "endIcon", type: "React.ReactNode", default: "undefined", description: "Icon on the right side." },
  { prop: "fullWidth", type: "boolean", default: "false", description: "Stretch to full container width." },
  { prop: "min", type: "string", default: "undefined", description: "Minimum selectable date." },
  { prop: "max", type: "string", default: "undefined", description: "Maximum selectable date." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled value (YYYY-MM-DD)." },
  { prop: "defaultValue", type: "string", default: "undefined", description: "Uncontrolled default value." },
  { prop: "onDateChange", type: "(value: string) => void", default: "undefined", description: "Callback when value changes." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable the field." },
];
