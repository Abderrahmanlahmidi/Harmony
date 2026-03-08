import { ClipboardList } from "lucide-react";
import { useState } from "react";
import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";
import { formExamples, formProps, formFieldProps } from "../../../../../constants/form.data";
import { DynamicForm } from "harmony-react-ui";

export default function FormPage() {
  const [submissions, setSubmissions] = useState<Record<string, any>[]>([]);

  const handleSubmit = (index: number) => (values: Record<string, any>) => {
    setSubmissions((prev) => {
      const next = [...prev];
      next[index] = values;
      return next;
    });
  };

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      <PageHeader
        category="Components"
        title="Dynamic Form"
        description="A configurable form builder that renders polished inputs, validation, and responsive layouts from a schema."
        icon={<ClipboardList className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {formExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock title={example.title} description={example.description} code={example.code}>
              <div className="w-full">
                <DynamicForm {...example.formProps} onSubmit={handleSubmit(index)} />

                {submissions[index] && (
                  <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-100 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                      Latest submission
                    </div>
                    <pre className="mt-3 text-xs text-neutral-700 font-mono overflow-x-auto">
                      {JSON.stringify(submissions[index], null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </CodeBlock>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Props Reference
        </h2>

        <div className="space-y-6">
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
                {formProps.map((row, index) => (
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

          <div className="overflow-x-auto rounded-xl border border-neutral-200">
            <table className="w-full">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200">
                  <th className="text-left p-4 font-semibold text-neutral-900">Field</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {formFieldProps.map((row, index) => (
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
        </div>
      </section>
    </div>
  );
}
