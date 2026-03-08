import { List as ListIcon } from "lucide-react";

import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";
import {
  listExamples,
  listItemProps,
  listProps,
} from "../../../../../constants/list.data";

export default function ListPage() {
  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Components"
        title="List"
        description="Structured rows for activities, tasks, and notifications."
        icon={<ListIcon className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {listExamples.map((example, index) => (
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

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Props Reference
        </h2>

        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-neutral-900">List</h3>
            <div className="overflow-x-auto rounded-xl border border-neutral-200">
              <table className="w-full">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Prop
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Type
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Default
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {listProps.map((row, index) => (
                    <tr key={index} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="p-4 font-mono text-sm text-primary font-medium">
                        {row.prop}
                      </td>
                      <td className="p-4 font-mono text-sm text-neutral-600">
                        {row.type}
                      </td>
                      <td className="p-4 font-mono text-sm text-neutral-600">
                        {row.default}
                      </td>
                      <td className="p-4 text-neutral-600">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-neutral-900">ListItem</h3>
            <div className="overflow-x-auto rounded-xl border border-neutral-200">
              <table className="w-full">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Prop
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Type
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Default
                    </th>
                    <th className="text-left p-4 font-semibold text-neutral-900">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {listItemProps.map((row, index) => (
                    <tr key={index} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="p-4 font-mono text-sm text-primary font-medium">
                        {row.prop}
                      </td>
                      <td className="p-4 font-mono text-sm text-neutral-600">
                        {row.type}
                      </td>
                      <td className="p-4 font-mono text-sm text-neutral-600">
                        {row.default}
                      </td>
                      <td className="p-4 text-neutral-600">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
