import { Stepper, Badge, Button } from "harmony-react-ui";
import { User, Palette, Rocket, CheckCircle2, Lock, Zap } from "lucide-react";

export const stepperExamples = [
  {
    title: "Onboarding Flow",
    description: "Horizontal stepper with numbered milestones.",
    code: `import { Stepper } from "harmony-react-ui";

const steps = [
  { label: "Account", description: "Profile & credentials" },
  { label: "Brand", description: "Theme selection" },
  { label: "Launch", description: "Publish workspace" }
];

<Stepper steps={steps} currentStep={2} />;`,
    children: (
      <Stepper
        currentStep={2}
        steps={[
          {
            label: "Account",
            description: "Profile & credentials",
            icon: <User size={16} />,
          },
          {
            label: "Brand",
            description: "Theme selection",
            icon: <Palette size={16} />,
          },
          {
            label: "Launch",
            description: "Publish workspace",
            icon: <Rocket size={16} />,
          },
        ]}
      />
    ),
  },
  {
    title: "Vertical Status",
    description: "Display explicit status for each step in a vertical layout.",
    code: `const steps = [
  { label: "Review", status: "complete" },
  { label: "Approval", status: "active" },
  { label: "Deployment", status: "upcoming" }
];

<Stepper steps={steps} orientation="vertical" />;`,
    children: (
      <Stepper
        orientation="vertical"
        steps={[
          {
            label: "Review",
            description: "Docs validated",
            status: "complete",
            icon: <CheckCircle2 size={16} />,
          },
          {
            label: "Approval",
            description: "Waiting on admin sign-off",
            status: "active",
            icon: <Lock size={16} />,
          },
          {
            label: "Deployment",
            description: "Release once approved",
            status: "upcoming",
            icon: <Rocket size={16} />,
          },
        ]}
      />
    ),
  },
  {
    title: "Ghost Variant",
    description: "A subtle variant for lightweight progress trackers.",
    code: `<Stepper
  variant="ghost"
  showNumbers={false}
  steps={[{ label: "Brief" }, { label: "Build" }, { label: "Ship" }]}
/>;`,
    children: (
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Stepper
          variant="ghost"
          showNumbers={false}
          steps={[
            { label: "Brief", icon: <Zap size={16} />, status: "complete" },
            { label: "Build", icon: <Zap size={16} />, status: "active" },
            { label: "Ship", icon: <Zap size={16} />, status: "upcoming" },
          ]}
        />
        <div className="flex items-center gap-2">
          <Badge variant="neutral">3 steps</Badge>
          <Button variant="outline" size="sm">
            Restart
          </Button>
        </div>
      </div>
    ),
  },
];

export const stepperProps = [
  { prop: "steps", type: "StepItem[]", default: "-", description: "Steps configuration array." },
  { prop: "currentStep", type: "number", default: "undefined", description: "1-based active step index. Overrides step statuses." },
  { prop: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Layout direction for the stepper." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Size of the step indicator and text." },
  { prop: "showNumbers", type: "boolean", default: "true", description: "Show numeric indicators when no icon is provided." },
  { prop: "variant", type: "'default' | 'ghost'", default: "'default'", description: "Visual style for the step indicators." },
  { prop: "onStepClick", type: "(step: number, item: StepItem) => void", default: "undefined", description: "Callback when a step is clicked." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the stepper container." },
];

export const stepItemProps = [
  { prop: "label", type: "string", default: "-", description: "Primary label for the step." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting description text." },
  { prop: "status", type: "'complete' | 'active' | 'upcoming'", default: "'upcoming'", description: "Manual status override." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Optional icon for the step indicator." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable interaction for the step." },
];
