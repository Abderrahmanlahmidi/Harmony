import { Accordion, Badge, Button } from "harmony-react-ui";
import { Rocket, Users, ShieldCheck, Wrench, LifeBuoy, Zap } from "lucide-react";

export const accordionExamples = [
  {
    title: "Product Updates",
    description: "Single-open accordion for release notes and key updates.",
    code: `import { Accordion } from "harmony-react-ui";
import { Rocket, Users, ShieldCheck } from "lucide-react";

const items = [
  { value: "release", title: "Q1 Release", icon: <Rocket size={16} />, content: <div /> },
  { value: "team", title: "Team Updates", icon: <Users size={16} />, content: <div /> },
  { value: "security", title: "Security", icon: <ShieldCheck size={16} />, content: <div /> }
];

<Accordion items={items} />;`,
    children: (
      <div className="w-full">
        <Accordion
          items={[
            {
              value: "release",
              title: "Q1 Release",
              icon: <Rocket size={16} />,
              badge: "New",
              description: "Highlights and key milestones delivered.",
              content: (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-neutral-700">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    12 new components shipped.
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-700">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    Motion presets added to core primitives.
                  </div>
                </div>
              ),
            },
            {
              value: "team",
              title: "Team Updates",
              icon: <Users size={16} />,
              description: "Ownership, hiring, and org structure.",
              content: (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Design",
                      "Engineering",
                      "Research",
                      "Growth",
                    ].map((label) => (
                      <Badge key={label} variant="neutral" className="px-3 py-1">
                        {label}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-neutral-600">
                    Team pods are aligned with the new product pillars.
                  </p>
                </div>
              ),
            },
            {
              value: "security",
              title: "Security",
              icon: <ShieldCheck size={16} />,
              description: "Compliance, access, and infra upgrades.",
              content: (
                <div className="space-y-3">
                  <div className="text-sm text-neutral-700">
                    SOC 2 monitoring now runs weekly audits.
                  </div>
                  <Button variant="outline" size="sm">
                    Review Controls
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
    title: "FAQ (Multiple Open)",
    description: "Allow multiple sections open for quick scanning.",
    code: `const items = [
  { value: "setup", title: "Setup", content: <div /> },
  { value: "billing", title: "Billing", content: <div /> },
  { value: "support", title: "Support", content: <div /> }
];

<Accordion items={items} type="multiple" defaultValue={["setup"]} />;`,
    children: (
      <div className="w-full">
        <Accordion
          type="multiple"
          variant="filled"
          defaultValue={["setup"]}
          items={[
            {
              value: "setup",
              title: "How do I set up Harmony?",
              icon: <Wrench size={16} />,
              content: (
                <p className="text-sm text-neutral-600">
                  Install the package, import styles, and start composing components.
                </p>
              ),
            },
            {
              value: "billing",
              title: "Do you offer team billing?",
              icon: <Zap size={16} />,
              content: (
                <p className="text-sm text-neutral-600">
                  Yes. Team billing is available for annual plans with role-based access.
                </p>
              ),
            },
            {
              value: "support",
              title: "Where can I get support?",
              icon: <LifeBuoy size={16} />,
              content: (
                <p className="text-sm text-neutral-600">
                  Reach out through the help center or join the community Discord.
                </p>
              ),
            },
          ]}
        />
      </div>
    ),
  },
];

export const accordionProps = [
  { prop: "items", type: "AccordionItem[]", default: "-", description: "Accordion configuration array with titles and content." },
  { prop: "value", type: "string | string[]", default: "undefined", description: "Controlled active item value(s)." },
  { prop: "defaultValue", type: "string | string[]", default: "undefined", description: "Initial active item(s) for uncontrolled usage." },
  { prop: "onValueChange", type: "(value: string | string[]) => void", default: "undefined", description: "Callback fired when the active item changes." },
  { prop: "type", type: "'single' | 'multiple'", default: "'single'", description: "Allow one or multiple items open at once." },
  { prop: "collapsible", type: "boolean", default: "true", description: "Allow closing the active item in single mode." },
  { prop: "variant", type: "'default' | 'filled'", default: "'default'", description: "Visual style of accordion surfaces." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Size of the accordion headers." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the accordion container." },
];

export const accordionItemProps = [
  { prop: "value", type: "string", default: "-", description: "Unique identifier for the item." },
  { prop: "title", type: "string", default: "-", description: "Heading text displayed in the trigger." },
  { prop: "content", type: "React.ReactNode", default: "-", description: "Content rendered inside the expanded panel." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting text under the title." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Leading icon in the trigger." },
  { prop: "badge", type: "string", default: "undefined", description: "Small badge text displayed after the title." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable interaction for the item." },
];
