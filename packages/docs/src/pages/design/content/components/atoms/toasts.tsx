import { Bell } from "lucide-react";

import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";
import { toastApi, toastExamples, toastProviderProps } from "../../../../../constants/toast.data";
import { Button, cn, useToast } from "harmony-react-ui";

export default function ToastsPage() {
    const { toast } = useToast();

    return (
        <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
            { }
            <PageHeader
                category="Feedback"
                title="Toast"
                description="Professional notifications with smooth framer-motion transitions and rich status styling."
                icon={<Bell className="w-10 h-10 text-primary" />}
                version={HARMONY_VERSION}
                badgeVariant="primary"
            />

            { }
            <section className="space-y-8">
                <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
                    Interactive Preview
                </h2>

                {toastExamples.map((example, index) => (
                    <div key={index} className="space-y-6">
                        <CodeBlock
                            title={example.title}
                            description={example.description}
                            code={example.code}
                        >
                            <div className="flex flex-wrap items-center gap-4 p-4">
                                {example.actions.map((action: any, actionIndex: number) => (
                                    <Button
                                        key={`${action.label}-${actionIndex}`}
                                        variant="outline"
                                        className={cn(
                                            "h-12 px-5 rounded-2xl font-semibold",
                                            action.className || "border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                                        )}
                                        onClick={() =>
                                            (toast as any)[action.type](action.message, action.duration)
                                        }
                                    >
                                        {action.icon && <span className="mr-2">{action.icon}</span>}
                                        {action.label}
                                    </Button>
                                ))}
                            </div>
                        </CodeBlock>
                    </div>
                ))}
            </section>

            { }
            <section className="space-y-8">
                <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
                    Props Reference
                </h2>

                <div className="overflow-x-auto rounded-xl border border-neutral-200">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-neutral-50 border-b border-neutral-200">
                                <th className="text-left p-4 font-semibold text-neutral-900">Method</th>
                                <th className="text-left p-4 font-semibold text-neutral-900">Signature</th>
                                <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200">
                            {toastApi.map((row, rowIndex) => (
                                <tr key={rowIndex} className="hover:bg-neutral-50/50 transition-colors">
                                    <td className="p-4 font-mono text-sm text-primary font-medium">{row.method}</td>
                                    <td className="p-4 font-mono text-sm text-neutral-600">{row.signature}</td>
                                    <td className="p-4 text-neutral-600">{row.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-neutral-900">ToastProvider</h3>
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
                                {toastProviderProps.map((row, rowIndex) => (
                                    <tr key={rowIndex} className="hover:bg-neutral-50/50 transition-colors">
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
