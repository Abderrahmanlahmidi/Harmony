import { Tabs, Badge, Button } from "harmony-react-ui";
import { BarChart3, Users, Shield, Settings, Sparkles, CheckCircle2 } from "lucide-react";

export const tabsExamples = [
  {
    title: "Workspace Overview",
    description: "Pill-style tabs with icons and a rich content panel.",
    code: `import { Tabs } from "harmony-react-ui";
import { BarChart3, Users, Shield } from "lucide-react";

const items = [
  {
    value: "overview",
    label: "Overview",
    icon: <BarChart3 size={16} />,
    content: <div>Overview content</div>
  },
  {
    value: "team",
    label: "Team",
    icon: <Users size={16} />,
    content: <div>Team content</div>
  },
  {
    value: "security",
    label: "Security",
    icon: <Shield size={16} />,
    content: <div>Security content</div>
  }
];

<Tabs items={items} />;`,
    children: (
      <div className="w-full">
        <Tabs
          items={[
            {
              value: "overview",
              label: "Overview",
              icon: <BarChart3 size={16} />,
              badge: "Live",
              content: (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
                    <Sparkles size={14} className="text-primary" />
                    Workspace Summary
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {["Active users", "Deployments", "Incidents"].map((label, index) => (
                      <div key={label} className="rounded-2xl border border-neutral-200 bg-neutral-100 p-4">
                        <div className="text-xs text-neutral-500">{label}</div>
                        <div className="text-xl font-bold text-neutral-900">
                          {index === 0 ? "128" : index === 1 ? "42" : "2"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              value: "team",
              label: "Team",
              icon: <Users size={16} />,
              content: (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Product",
                      "Design",
                      "Engineering",
                      "QA",
                      "Research",
                    ].map((team) => (
                      <Badge key={team} variant="neutral" className="px-3 py-1">
                        {team}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-neutral-600">
                    Keep teams aligned with shared milestones and ownership.
                  </p>
                </div>
              ),
            },
            {
              value: "security",
              label: "Security",
              icon: <Shield size={16} />,
              content: (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-neutral-700">
                    <CheckCircle2 size={16} className="text-success" />
                    SSO enabled for all members.
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-700">
                    <CheckCircle2 size={16} className="text-success" />
                    Audit logs synced daily.
                  </div>
                  <Button variant="outline" size="sm" className="mt-2">
                    Review Policies
                  </Button>
                </div>
              ),
            },
          ]}
        />
      </div>
    ),
  },
  {
    title: "Underline Variant",
    description: "A lightweight tab style for dense dashboards.",
    code: `const items = [
  { value: "activity", label: "Activity", content: <div /> },
  { value: "signals", label: "Signals", content: <div /> },
  { value: "alerts", label: "Alerts", content: <div />, disabled: true }
];

<Tabs items={items} variant="underline" />;`,
    children: (
      <div className="w-full">
        <Tabs
          variant="underline"
          items={[
            {
              value: "activity",
              label: "Activity",
              badge: "12",
              content: (
                <div className="space-y-3">
                  <div className="text-sm text-neutral-600">
                    Latest product events and releases.
                  </div>
                  <Button variant="primary" size="sm">
                    View All Activity
                  </Button>
                </div>
              ),
            },
            {
              value: "signals",
              label: "Signals",
              badge: "4",
              content: (
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-neutral-900">
                    High intent signals
                  </div>
                  <p className="text-sm text-neutral-600">
                    Monitor engaged accounts and trigger outbound workflows.
                  </p>
                </div>
              ),
            },
            {
              value: "alerts",
              label: "Alerts",
              badge: "0",
              disabled: true,
              content: <div />,
            },
          ]}
        />
      </div>
    ),
  },
  {
    title: "Vertical Navigation",
    description: "Stacked tabs for settings and configuration flows.",
    code: `const items = [
  { value: "general", label: "General", content: <div /> },
  { value: "members", label: "Members", content: <div /> },
  { value: "billing", label: "Billing", content: <div /> }
];

<Tabs items={items} orientation="vertical" />;`,
    children: (
      <div className="w-full">
        <Tabs
          orientation="vertical"
          items={[
            {
              value: "general",
              label: "General",
              icon: <Settings size={16} />,
              content: (
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-neutral-900">
                    General settings
                  </div>
                  <p className="text-sm text-neutral-600">
                    Manage workspace name, timezone, and visibility.
                  </p>
                </div>
              ),
            },
            {
              value: "members",
              label: "Members",
              icon: <Users size={16} />,
              content: (
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-neutral-900">
                    Member access
                  </div>
                  <p className="text-sm text-neutral-600">
                    Invite teammates and assign roles.
                  </p>
                </div>
              ),
            },
            {
              value: "billing",
              label: "Billing",
              icon: <Shield size={16} />,
              content: (
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-neutral-900">
                    Billing preferences
                  </div>
                  <p className="text-sm text-neutral-600">
                    Update invoices, payment methods, and plan details.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </div>
    ),
  },
];

export const tabsProps = [
  { prop: "items", type: "TabItem[]", default: "-", description: "Tabs configuration with labels, values, and content." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled active tab value." },
  { prop: "defaultValue", type: "string", default: "undefined", description: "Initial active tab for uncontrolled usage." },
  { prop: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Callback fired when a tab changes." },
  { prop: "variant", type: "'pill' | 'underline'", default: "'pill'", description: "Visual style of the tab list." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Size of the tab triggers." },
  { prop: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Layout direction for the tab list." },
  { prop: "fullWidth", type: "boolean", default: "false", description: "Stretch tabs to fill the available width." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the container." },
];

export const tabItemProps = [
  { prop: "value", type: "string", default: "-", description: "Unique identifier for the tab." },
  { prop: "label", type: "string", default: "-", description: "Label displayed on the tab trigger." },
  { prop: "content", type: "React.ReactNode", default: "-", description: "Content rendered inside the active panel." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Optional icon shown before the label." },
  { prop: "badge", type: "string", default: "undefined", description: "Small badge text displayed after the label." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable interaction for the tab." },
];
