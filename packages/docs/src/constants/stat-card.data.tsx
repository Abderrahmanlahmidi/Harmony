import { StatCard } from "harmony-react-ui";
import { ArrowUpRight, Users } from "lucide-react";

export const statCardExamples = [
  {
    title: "Metric Cards",
    description: "Highlight KPIs with value and change indicators.",
    code: `import { StatCard } from "harmony-react-ui";
import { Users } from "lucide-react";

export default function Metrics() {
  return (
    <StatCard
      title="Active Users"
      value="12,480"
      change="+8.4%"
      changeTone="positive"
      icon={<Users size={20} />}
    />
  );
}`,
    children: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <StatCard
          title="Active Users"
          value="12,480"
          change="+8.4%"
          changeTone="positive"
          icon={<Users size={20} />}
        />
        <StatCard
          title="Conversion Rate"
          value="4.6%"
          change="-0.9%"
          changeTone="negative"
          icon={<ArrowUpRight size={20} />}
        />
        <StatCard
          title="Revenue"
          value="$84,120"
          change="+12.1%"
          changeTone="positive"
          icon={<ArrowUpRight size={20} />}
        />
      </div>
    )
  }
];

export const statCardProps = [
  { prop: "title", type: "string", default: "-", description: "Label above the value." },
  { prop: "value", type: "string", default: "-", description: "Primary metric value." },
  { prop: "change", type: "string", default: "undefined", description: "Delta value displayed in footer." },
  { prop: "changeTone", type: "'positive' | 'negative' | 'neutral'", default: "'neutral'", description: "Color for change text." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting description." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Icon displayed on the right." },
  { prop: "footer", type: "React.ReactNode", default: "undefined", description: "Custom footer content." },
];
