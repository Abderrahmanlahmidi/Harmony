import { Table } from "lucide-react";

import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";
import {
  dataTableColumns,
  dataTableExample,
  dataTableProps,
  dataTableRows,
} from "../../../../../constants/data-table.data";
import { DataTable, Button } from "harmony-react-ui";

export default function DataTablePage() {
  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Components"
        title="Data Table"
        description="A dynamic, data-driven table with search, sorting, pagination, and row selection baked in."
        icon={<Table className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        <CodeBlock
          title={dataTableExample.title}
          description={dataTableExample.description}
          code={dataTableExample.code}
        >
          <div className="w-full">
            <DataTable
              title="Team Operations"
              description="Track roles, activity, and workload in real time."
              data={dataTableRows}
              columns={dataTableColumns}
              searchable
              searchKeys={["name", "email", "role", "status"]}
              selectable
              pageSize={6}
              pageSizeOptions={[6, 12, 24]}
              toolbarActions={
                <Button variant="outline" size="sm">
                  Export
                </Button>
              }
            />
          </div>
        </CodeBlock>
      </section>

      { }
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Props Reference
        </h2>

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
              {dataTableProps.map((row, index) => (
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
      </section>
    </div>
  );
}
