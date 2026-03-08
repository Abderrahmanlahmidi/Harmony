import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "harmony-react-ui";
import { PageHeader } from "../components/PageHeader";
import { HARMONY_VERSION } from "../../../../constants/common";
import { Check, Copy, Terminal } from "lucide-react";

const installOptions = [
  { id: "npm", label: "npm", command: "npm i harmony-react-ui" },
  { id: "pnpm", label: "pnpm", command: "pnpm add harmony-react-ui" },
  { id: "yarn", label: "yarn", command: "yarn add harmony-react-ui" },
];

const setupSteps = [
  {
    title: "Install the package",
    code: "npm i harmony-react-ui",
  },
  {
    title: "Import styles once",
    code: 'import "harmony-react-ui/styles.css";',
  },
  {
    title: "Use components",
    code: "<Button>Launch</Button>",
  },
];

const bestPractices = [
  {
    title: "Compose with primitives",
    description:
      "Start from core components and build your layout with predictable spacing.",
  },
  {
    title: "Keep APIs consistent",
    description:
      "Reuse the same variants and sizes across pages to reduce UI drift.",
  },
  {
    title: "Lean on tokens",
    description:
      "Let colors, typography, and spacing tokens drive your design decisions.",
  },
];

export default function Usage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCopy = (id: string, command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Documentation"
        title="Quickstart"
        description="Install Harmony, import styles, and ship your first component in minutes."
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-2">
          <Terminal className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-black text-neutral-900 italic uppercase">
            Installation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {installOptions.map((option) => (
            <Card key={option.id} hoverable className="h-full">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="rounded-full uppercase text-[11px]">
                    {option.label}
                  </Badge>
                  <button
                    onClick={() => handleCopy(option.id, option.command)}
                    className={`flex items-center gap-2 px-2 py-1 rounded-md transition-all text-xs font-bold ${
                      copiedId === option.id
                        ? "text-success bg-success/10"
                        : "text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50"
                    }`}
                  >
                    {copiedId === option.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="font-mono text-sm text-neutral-900 bg-neutral-100 rounded-lg px-3 py-2 border border-neutral-200">
                  {option.command}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      { }
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-2">
          <h2 className="text-2xl font-black text-neutral-900 italic uppercase">
            Setup
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {setupSteps.map((step, index) => (
            <Card key={step.title} className="h-full">
              <CardHeader className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-neutral-100 border border-neutral-200 flex items-center justify-center font-black text-neutral-700">
                  {index + 1}
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                  <div className="font-mono text-xs bg-neutral-100 border border-neutral-200 rounded-lg px-3 py-2 text-neutral-700">
                    {step.code}
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      { }
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-2">
          <h2 className="text-2xl font-black text-neutral-900 italic uppercase">
            First Component
          </h2>
        </div>

        <Card>
          <CardHeader className="space-y-2">
            <CardTitle className="text-lg">App.tsx</CardTitle>
            <CardDescription>Import and use Harmony components directly.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-xl p-6 text-sm font-mono text-neutral-800 overflow-x-auto">
              <code>{`import { Button } from "harmony-react-ui";
import { Sparkles } from "lucide-react";

export default function App() {
  return (
    <Button variant="primary" size="lg" rightIcon={<Sparkles size={18} />}>
      Harmony UI
    </Button>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      { }
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-2">
          <h2 className="text-2xl font-black text-neutral-900 italic uppercase">
            Best Practices
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bestPractices.map((item) => (
            <Card key={item.title} hoverable className="h-full">
              <CardHeader className="space-y-2">
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      { }
      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-neutral-200 rounded-2xl p-6 bg-neutral-50">
        <div className="space-y-2">
          <div className="text-sm font-black uppercase tracking-[0.2em] text-neutral-400">
            Next
          </div>
          <div className="text-xl font-bold text-neutral-900">Browse the component library</div>
          <div className="text-sm text-neutral-600">
            See all atoms, layouts, and advanced patterns.
          </div>
        </div>
        <Button
          variant="primary"
          size="lg"
          className="rounded-2xl"
          onClick={() => navigate("/system/buttons")}
        >
          View Components
        </Button>
      </section>
    </div>
  );
}
