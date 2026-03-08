import { useState } from "react";
import { Circle } from "lucide-react";
import CodeBlock from "../CodeBlock";
import {
  radioExamples,
  radioProps,
  radioGroupProps,
} from "../../../../../constants/radio.data";
import { Radio as RadioComponent, RadioGroup as RadioGroupComponent } from "harmony-react-ui";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";

export default function RadiosPage() {
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [selectedSize, setSelectedSize] = useState("md");

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Form"
        title="Radio"
        description="A refined selection tool for mutually exclusive options. Features smooth animations, distinct sizing, and rich labeling."
        icon={<Circle className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {radioExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock
              title={example.title}
              description={example.description}
              code={example.code}
            >
              {example.hasState ? (
                <div className="p-4">
                  <RadioGroupComponent label={example.title}>
                    {example.options.map((option: any, optionIndex) => (
                      <RadioComponent
                        key={optionIndex}
                        label={option.label}
                        name={example.stateKey || "example"}
                        checked={
                          example.stateKey === "selectedPlan"
                            ? selectedPlan === option.value
                            : selectedSize === option.value
                        }
                        onChange={() => {
                          if (example.stateKey === "selectedPlan") {
                            setSelectedPlan(option.value);
                          } else if (example.stateKey === "selectedSize") {
                            setSelectedSize(option.value);
                          }
                        }}
                        description={option.description}
                        size={option.size}
                        {...option}
                      />
                    ))}
                  </RadioGroupComponent>
                </div>
              ) : (
                <div className="p-4 space-y-8">
                  {example.options.map((option: any, optionIndex) => (
                    <RadioComponent key={optionIndex} {...option} />
                  ))}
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
                {radioProps.map((row, index) => (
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
                {radioGroupProps.map((row, index) => (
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
