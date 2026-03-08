import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "harmony-react-ui";
import { PageHeader } from "../components/PageHeader";
import { HARMONY_VERSION } from "../../../../constants/common";
import {
  ArrowRight,
  BookOpen,
  Code,
  Layers,
  Palette,
  Shield,
  Zap,
} from "lucide-react";

const highlights = [
  {
    title: "Design Tokens",
    description:
      "A unified palette, spacing scale, and typography system that keeps every screen consistent.",
    icon: <Palette className="w-5 h-5 text-primary" />,
  },
  {
    title: "Performance",
    description:
      "Lean components and optimized interactions designed for modern frameworks and fast builds.",
    icon: <Zap className="w-5 h-5 text-secondary" />,
  },
  {
    title: "Accessibility",
    description:
      "Keyboard-first patterns, focus states, and WCAG-friendly contrast baked in by default.",
    icon: <Shield className="w-5 h-5 text-amber-500" />,
  },
];

const principles = [
  {
    name: "Clarity",
    description: "Make interfaces readable at a glance and reduce cognitive load.",
    tone: "text-primary",
  },
  {
    name: "Efficiency",
    description: "Minimize friction so users can accomplish tasks faster.",
    tone: "text-secondary",
  },
  {
    name: "Consistency",
    description: "Keep a unified look and feel across every surface and flow.",
    tone: "text-neutral-900",
  },
];

const nextSteps = [
  {
    title: "Quickstart Guide",
    description: "Install the package and ship your first layout in minutes.",
    icon: <BookOpen className="w-5 h-5 text-primary" />,
    path: "/system/usage",
  },
  {
    title: "Component Library",
    description: "Explore production-ready UI building blocks.",
    icon: <Layers className="w-5 h-5 text-secondary" />,
    path: "/system/buttons",
  },
  {
    title: "Usage Patterns",
    description: "Learn composition, theming, and best practices.",
    icon: <Code className="w-5 h-5 text-neutral-700" />,
    path: "/system/usage",
  },
];

export default function Introduction() {
  const navigate = useNavigate();

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Documentation"
        title="Introduction"
        description="Harmony is a modern UI system built for consistent, accessible, and scalable product experiences."
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item) => (
          <Card key={item.title} hoverable className="h-full">
            <CardHeader className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-neutral-100 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="space-y-2">
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </section>

      { }
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Guiding Principles
        </h2>
        <div className="overflow-x-auto rounded-xl border border-neutral-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-6 py-4 text-sm font-bold text-neutral-900 w-1/4">
                  Principle
                </th>
                <th className="px-6 py-4 text-sm font-bold text-neutral-900">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {principles.map((row) => (
                <tr key={row.name}>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${row.tone}`}>{row.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-neutral-600">{row.description}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      { }
      <section className="space-y-8">
        <div className="flex items-center justify-between gap-6 border-b border-neutral-200 pb-2 flex-wrap">
          <h2 className="text-2xl font-black text-neutral-900 italic uppercase">
            Next Steps
          </h2>
          <Badge variant="outline" className="rounded-full">
            Start Building
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nextSteps.map((step) => (
            <Card
              key={step.title}
              hoverable
              className="cursor-pointer"
              onClick={() => navigate(step.path)}
            >
              <CardHeader className="space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-neutral-100 flex items-center justify-center">
                  {step.icon}
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="primary"
            size="lg"
            className="rounded-2xl"
            rightIcon={<ArrowRight size={20} />}
            onClick={() => navigate("/system/usage")}
          >
            Open Quickstart
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-2xl"
            onClick={() => navigate("/system/buttons")}
          >
            Browse Components
          </Button>
        </div>
      </section>
    </div>
  );
}
