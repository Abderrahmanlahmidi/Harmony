import { useState } from "react";
import { CheckSquare } from "lucide-react";
import CodeBlock from "../CodeBlock";
import {
  checkboxExamples,
  checkboxProps,
  checkboxGroupProps,
} from "../../../../../constants/checkbox.data";
import { Checkbox as CheckboxComponent, CheckboxGroup as CheckboxGroupComponent } from "harmony-react-ui";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";

export default function CheckboxesPage() {
  const [checkedItems, setCheckedItems] = useState({
    notifications: true,
    newsletter: false,
    marketing: false,
  });

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Form"
        title="Checkbox"
        description="A multi-selection tool for independent options. Features SVG stroke animations, indeterminate states, and logical grouping."
        icon={<CheckSquare className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {checkboxExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock
              title={example.title}
              description={example.description}
              code={example.code}
            >
              {example.groupLabel ? (
                <div className="p-4">
                  <CheckboxGroupComponent label={example.groupLabel}>
                    {example.options.map((option: any, optionIndex) => (
                      <CheckboxComponent
                        key={optionIndex}
                        label={option.label}
                        description={option.description}
                        defaultChecked={option.defaultChecked}
                        size={option.size}
                        error={option.error}
                        disabled={option.disabled}
                        indeterminate={option.indeterminate}
                        name={option.name}
                      />
                    ))}
                  </CheckboxGroupComponent>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  {example.options.map((option: any, optionIndex) => {
                    if (example.hasState && option.key) {
                      return (
                        <CheckboxComponent
                          key={optionIndex}
                          label={option.label}
                          description={option.description}
                          checked={checkedItems[option.key as keyof typeof checkedItems]}
                          onChange={(e) =>
                            setCheckedItems({
                              ...checkedItems,
                              [option.key!]: e.target.checked,
                            })
                          }
                        />
                      );
                    }
                    return (
                      <CheckboxComponent
                        key={optionIndex}
                        label={option.label}
                        description={option.description}
                        defaultChecked={option.defaultChecked}
                        size={option.size as any}
                        error={option.error}
                        disabled={option.disabled}
                        indeterminate={option.indeterminate}
                        name={option.name}
                      />
                    );
                  })}
                </div>
              )}
            </CodeBlock>
          </div>
        ))}
      </section>

      { }
      <section className="space-y-8">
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
                {checkboxProps.map((row, index) => (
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
                  <th className="text-left p-4 font-semibold text-neutral-900">Prop</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                  <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {checkboxGroupProps.map((row, index) => (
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
