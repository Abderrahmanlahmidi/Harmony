import { useState } from "react";
import { Layout } from "lucide-react";
import { Modal } from "harmony-react-ui";
import type { ModalVariant } from "harmony-react-ui";
import { Button } from "harmony-react-ui";
import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";
import { modalExamples, modalProps } from "../../../../../constants/modal.data";

export default function ModalsPage() {
  const [activeModal, setActiveModal] = useState<{
    isOpen: boolean;
    variant: ModalVariant;
    showBody?: boolean;
  } | null>(null);

  const openModal = (variant: ModalVariant, showBody?: boolean) => {
    setActiveModal({ isOpen: true, variant, showBody });
  };

  const closeModal = () => {
    setActiveModal((prev) => (prev ? { ...prev, isOpen: false } : null));
  };

  const activeVariant = activeModal?.variant || "info";

  const modalCopy: Record<ModalVariant, { title: string; description: string }> = {
    success: {
      title: "Operation Successful",
      description: "All database migrations have been executed correctly.",
    },
    info: {
      title: "System Information",
      description: "The new system patch is ready for installation.",
    },
    warning: {
      title: "Caution Advised",
      description: "Your account is nearing its monthly storage limit.",
    },
    danger: {
      title: "Critical Failure",
      description: "Unable to process payment due to an expired card.",
    },
  };

  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      <PageHeader
        category="Overlays"
        title="Modal"
        description="Polished dialog boxes that provide contextual information or require user interaction without leaving the current flow."
        icon={<Layout className="w-10 h-10 text-primary" />}
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        {modalExamples.map((example, index) => (
          <div key={index} className="space-y-6">
            <CodeBlock title={example.title} description={example.description} code={example.code}>
              <div className="flex flex-wrap items-center gap-4 p-4">
                {example.actions.map((action: any, actionIndex: number) => (
                  <Button
                    key={`${action.label}-${actionIndex}`}
                    variant="outline"
                    className={`h-12 px-5 rounded-2xl font-semibold ${
                      action.className ||
                      "border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                    }`}
                    onClick={() => openModal(action.variant as ModalVariant, action.showBody)}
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
              {modalProps.map((row, index) => (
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

      <Modal
        isOpen={activeModal?.isOpen || false}
        onClose={closeModal}
        variant={activeVariant}
        title={modalCopy[activeVariant].title}
        description={modalCopy[activeVariant].description}
      >
        {activeModal?.showBody && (
          <div className="text-sm leading-relaxed p-4 bg-neutral-100 rounded-2xl border border-neutral-200 italic text-neutral-600">
            "This is an example of custom injection into the modal body, allowing for complex layouts within the dialog."
          </div>
        )}
      </Modal>
    </div>
  );
}
