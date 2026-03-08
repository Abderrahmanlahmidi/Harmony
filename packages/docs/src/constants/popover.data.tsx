import { Popover, Button, Badge, Tag } from "harmony-react-ui";
import { Bell, Info, Sliders, Settings, Users } from "lucide-react";

export const popoverExamples = [
  {
    title: "Quick Actions",
    description: "Popover with a compact action list.",
    code: `import { Popover, Button } from "harmony-react-ui";
import { Bell, Info } from "lucide-react";

<Popover
  content={
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <Bell size={16} /> Alerts
      </div>
      <div className="flex items-center gap-2 text-sm">
        <Info size={16} /> Product updates
      </div>
    </div>
  }
>
  <Button variant="outline">Open</Button>
</Popover>;`,
    children: (
      <div className="flex flex-wrap gap-4">
        <Popover
          content={
            <div className="space-y-3">
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">Actions</div>
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <Bell size={16} /> Alerts
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <Info size={16} /> Product updates
              </div>
              <Button variant="primary" size="sm" className="w-full">
                View inbox
              </Button>
            </div>
          }
        >
          <Button variant="outline">Open actions</Button>
        </Popover>
      </div>
    ),
  },
  {
    title: "Filters & Settings",
    description: "A wide popover panel for configuration options.",
    code: `import { Popover, Button } from "harmony-react-ui";

<Popover
  placement="right"
  content={<div>Settings</div>}
>
  <Button variant="outline">Filters</Button>
</Popover>;`,
    children: (
      <div className="flex flex-wrap gap-4">
        <Popover
          placement="right"
          content={
            <div className="space-y-4 min-w-[220px]">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                <Sliders size={16} /> Filters
              </div>
              <div className="space-y-2">
                {["Active", "Paused", "Draft"].map((label) => (
                  <Badge key={label} variant="neutral" className="px-3 py-1">
                    {label}
                  </Badge>
                ))}
              </div>
              <Button variant="primary" size="sm" className="w-full">
                Apply Filters
              </Button>
            </div>
          }
        >
          <Button variant="outline" leftIcon={<Sliders size={16} />}>
            Filters
          </Button>
        </Popover>
        <Popover
          placement="bottom"
          variant="dark"
          content={
            <div className="space-y-3">
              <div className="text-sm font-semibold">Team Access</div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Admins",
                  "Editors",
                  "Viewers",
                ].map((role) => (
                  <Tag key={role} variant="outline" className="border-white/40 text-white">
                    {role}
                  </Tag>
                ))}
              </div>
            </div>
          }
        >
          <Button variant="outline" leftIcon={<Users size={16} />}>
            Access
          </Button>
        </Popover>
      </div>
    ),
  },
  {
    title: "Controlled Popover",
    description: "Drive visibility with external state.",
    code: `const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={setOpen} content={<div>Details</div>}>
  <Button>Toggle</Button>
</Popover>;`,
    children: (
      <div className="flex flex-wrap gap-4">
        <Popover
          variant="light"
          content={
            <div className="space-y-2 min-w-[200px]">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                <Settings size={16} /> Preferences
              </div>
              <p className="text-sm text-neutral-600">
                Choose notification and workflow settings.
              </p>
              <Button variant="primary" size="sm" className="w-full">
                Save settings
              </Button>
            </div>
          }
        >
          <Button variant="outline">Open settings</Button>
        </Popover>
      </div>
    ),
  },
];

export const popoverProps = [
  { prop: "content", type: "React.ReactNode", default: "-", description: "Popover content rendered inside the floating panel." },
  { prop: "children", type: "React.ReactElement", default: "-", description: "Trigger element for the popover." },
  { prop: "placement", type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", description: "Position of the popover relative to the trigger." },
  { prop: "offset", type: "number", default: "10", description: "Spacing (px) between trigger and popover." },
  { prop: "variant", type: "'light' | 'dark'", default: "'light'", description: "Surface style for the popover." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Padding and text size." },
  { prop: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
  { prop: "defaultOpen", type: "boolean", default: "false", description: "Initial open state for uncontrolled usage." },
  { prop: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired on open/close." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable popover interactions." },
  { prop: "closeOnOutsideClick", type: "boolean", default: "true", description: "Close when clicking outside the popover." },
  { prop: "closeOnEscape", type: "boolean", default: "true", description: "Close when pressing Escape." },
  { prop: "withArrow", type: "boolean", default: "true", description: "Show the arrow indicator." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the popover panel." },
];
