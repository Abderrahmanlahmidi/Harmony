import { Slider } from "harmony-react-ui";

export const sliderExamples = [
  {
    title: "Basic Slider",
    description: "A standard range input with label and helper text.",
    code: `import { Slider } from "harmony-react-ui";

export default function BasicSlider() {
  return (
    <Slider
      label="Project Progress"
      description="Track completion across the sprint."
      helperText="Move the handle to update progress."
      defaultValue={48}
      min={0}
      max={100}
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl">
        <Slider
          label="Project Progress"
          description="Track completion across the sprint."
          helperText="Move the handle to update progress."
          defaultValue={48}
          min={0}
          max={100}
        />
      </div>
    )
  },
  {
    title: "Sizes",
    description: "Small, medium, and large sliders for different layouts.",
    code: `import { Slider } from "harmony-react-ui";

export default function SliderSizes() {
  return (
    <div className="space-y-6">
      <Slider label="Small" size="sm" defaultValue={20} />
      <Slider label="Medium" size="md" defaultValue={45} />
      <Slider label="Large" size="lg" defaultValue={70} />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-xl">
        <Slider label="Small" size="sm" defaultValue={20} />
        <Slider label="Medium" size="md" defaultValue={45} />
        <Slider label="Large" size="lg" defaultValue={70} />
      </div>
    )
  },
  {
    title: "States",
    description: "Success, error, and disabled states.",
    code: `import { Slider } from "harmony-react-ui";

export default function SliderStates() {
  return (
    <div className="space-y-6">
      <Slider label="Approved Budget" success="Looks good." defaultValue={75} />
      <Slider label="Risk Score" error="Too high." defaultValue={90} />
      <Slider label="Locked" disabled defaultValue={30} />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-xl">
        <Slider label="Approved Budget" success="Looks good." defaultValue={75} />
        <Slider label="Risk Score" error="Too high." defaultValue={90} />
        <Slider label="Locked" disabled defaultValue={30} />
      </div>
    )
  },
];

export const sliderProps = [
  { prop: "label", type: "string", default: "undefined", description: "Label text displayed above the slider." },
  { prop: "description", type: "string", default: "undefined", description: "Optional description below the label." },
  { prop: "helperText", type: "string", default: "undefined", description: "Helper text displayed below the slider." },
  { prop: "error", type: "string | boolean", default: "undefined", description: "Error message or boolean flag." },
  { prop: "success", type: "string | boolean", default: "undefined", description: "Success message or boolean flag." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Height of the slider track." },
  { prop: "min", type: "number", default: "0", description: "Minimum value." },
  { prop: "max", type: "number", default: "100", description: "Maximum value." },
  { prop: "step", type: "number", default: "1", description: "Step increment." },
  { prop: "defaultValue", type: "number", default: "min", description: "Initial value for uncontrolled usage." },
  { prop: "value", type: "number", default: "undefined", description: "Controlled value." },
  { prop: "showValue", type: "boolean", default: "true", description: "Show current value next to the label." },
  { prop: "showMinMax", type: "boolean", default: "true", description: "Show min/max labels beneath the slider." },
  { prop: "formatValue", type: "(value: number) => string", default: "undefined", description: "Format the displayed value." },
  { prop: "onValueChange", type: "(value: number) => void", default: "undefined", description: "Callback with numeric value on change." },
  { prop: "fullWidth", type: "boolean", default: "false", description: "Stretch to full container width." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable the slider." },
];
