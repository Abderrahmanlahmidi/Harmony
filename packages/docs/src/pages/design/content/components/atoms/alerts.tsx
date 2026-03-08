import { AlertTriangle } from "lucide-react";
import CodeBlock from "../CodeBlock";
import {
  alertExamples,
  alertProps
} from "../../../../../constants/alert.data";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";

export default function AlertsPage() {
  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      <PageHeader
        category="Feedback"
        title="Alerts"
        description="Feedback messages for typical user actions, providing context-aware information and alerts."
        icon={<AlertTriangle className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">Interactive Preview</h2>

        {alertExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock
              title={example.title}
              description={example.description}
              code={example.code}
            >
              {example.children}
            </CodeBlock>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">Props Reference</h2>

        <div className="overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="p-4 font-bold text-neutral-900 text-sm">Prop</th>
                <th className="p-4 font-bold text-neutral-900 text-sm">Type</th>
                <th className="p-4 font-bold text-neutral-900 text-sm">Default</th>
                <th className="p-4 font-bold text-neutral-900 text-sm">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {alertProps.map((row, index) => (
                <tr key={index} className="hover:bg-neutral-50/30 transition-colors">
                  <td className="p-4 font-mono text-sm text-primary font-bold">{row.prop}</td>
                  <td className="p-4 font-mono text-xs text-neutral-600 whitespace-nowrap">{row.type}</td>
                  <td className="p-4 font-mono text-xs text-neutral-500">{row.default}</td>
                  <td className="p-4 text-sm text-neutral-600 font-medium">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
