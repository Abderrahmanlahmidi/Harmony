import { TrendingUp } from "lucide-react";
import CodeBlock from "../CodeBlock";
import { progressExamples, progressProps } from "../../../../../constants/progress.data";
import { PageHeader } from "../PageHeader";
import { Progress as ProgressComponent } from "harmony-react-ui";
import { HARMONY_VERSION } from "../../../../../constants/common";

export default function ProgressPage() {
  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      <PageHeader
        category="Feedback"
        title="Progress"
        description="Simple linear progress indicators for showing completion status and progress tracking. Clean, accessible, and customizable."
        icon={<TrendingUp className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {progressExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock
              title={example.title}
              description={example.description}
              code={example.code}
            >
              <div className="space-y-6 w-full">
                {example.examples.map((ex, exIndex) => (
                  <ProgressComponent key={exIndex} {...ex} />
                ))}
              </div>
            </CodeBlock>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Props Reference
        </h2>

        <div className="overflow-x-auto rounded-xl border border-neutral-200">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="text-left p-4 font-semibold text-neutral-900">Prop</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {progressProps.map((row, index) => (
                <tr key={index} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-primary font-medium">{row.prop}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.type}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.default}</td>
                  <td className="p-4 text-neutral-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
