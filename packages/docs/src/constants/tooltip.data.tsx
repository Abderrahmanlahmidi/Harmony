import { Tooltip, Button, Tag } from "harmony-react-ui";
import { Info, HelpCircle, Sparkles, ShieldCheck } from "lucide-react";

export const tooltipExamples = [
  {
    title: "Basic Placement",
    description: "Tooltips can be positioned on any side of the trigger.",
    code: `import { Tooltip, Button } from "harmony-react-ui";

<Tooltip content="Top tooltip" placement="top">
  <Button variant="outline">Top</Button>
</Tooltip>`,
    children: (
      <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
        <Tooltip content="Top tooltip" placement="top">
          <Button variant="outline">Top</Button>
        </Tooltip>
        <Tooltip content="Right tooltip" placement="right">
          <Button variant="outline">Right</Button>
        </Tooltip>
        <Tooltip content="Bottom tooltip" placement="bottom">
          <Button variant="outline">Bottom</Button>
        </Tooltip>
        <Tooltip content="Left tooltip" placement="left">
          <Button variant="outline">Left</Button>
        </Tooltip>
      </div>
    ),
  },
  {
    title: "Variants & Sizes",
    description: "Use light or dark surfaces and adjust sizing for density.",
    code: `import { Tooltip, Tag } from "harmony-react-ui";

<Tooltip content="Default dark" size="sm">
  <Tag>Dark</Tag>
</Tooltip>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Tooltip content="System insight" size="sm">
          <Tag variant="neutral">Small</Tag>
        </Tooltip>
        <Tooltip content="Premium access" size="md" variant="light">
          <Tag variant="outline">Medium</Tag>
        </Tooltip>
        <Tooltip content="Enterprise security" size="lg">
          <Tag variant="primary">Large</Tag>
        </Tooltip>
      </div>
    ),
  },
  {
    title: "Delayed Hints",
    description: "Add a slight delay for calmer, less noisy tooltips.",
    code: `import { Tooltip, Button } from "harmony-react-ui";

<Tooltip content="Security enforced" delay={300}>
  <Button>Hover me</Button>
</Tooltip>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Tooltip
          content={
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-success" />
              Security enforced
            </div>
          }
          delay={300}
        >
          <Button variant="primary">Hover me</Button>
        </Tooltip>
        <Tooltip content="Helpful guidance" variant="light" placement="right">
          <Button variant="outline" leftIcon={<Info size={16} />}>
            Learn more
          </Button>
        </Tooltip>
        <Tooltip content="Shortcut: Cmd + K" placement="bottom">
          <Button variant="outline" leftIcon={<HelpCircle size={16} />}>
            Open palette
          </Button>
        </Tooltip>
        <Tooltip content="Magic is enabled" placement="top">
          <Button variant="outline" leftIcon={<Sparkles size={16} />}>
            Smart mode
          </Button>
        </Tooltip>
      </div>
    ),
  },
];

export const tooltipProps = [
  { prop: "content", type: "React.ReactNode", default: "-", description: "Tooltip content rendered inside the floating panel." },
  { prop: "children", type: "React.ReactElement", default: "-", description: "Trigger element for the tooltip." },
  { prop: "placement", type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: "Position of the tooltip relative to the trigger." },
  { prop: "delay", type: "number", default: "0", description: "Delay (ms) before showing the tooltip." },
  { prop: "closeDelay", type: "number", default: "0", description: "Delay (ms) before hiding the tooltip." },
  { prop: "offset", type: "number", default: "8", description: "Spacing (px) between trigger and tooltip." },
  { prop: "variant", type: "'dark' | 'light'", default: "'dark'", description: "Surface style for the tooltip." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tooltip padding and text size." },
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
  { prop: "defaultOpen", type: "boolean", default: "false", description: "Initial open state for uncontrolled usage." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired on open/close." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable tooltip interactions." },
  { prop: "withArrow", type: "boolean", default: "true", description: "Show the arrow indicator." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the tooltip panel." },
];
