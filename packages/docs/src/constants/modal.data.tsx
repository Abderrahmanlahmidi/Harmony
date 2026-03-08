import { AlertCircle, AlertTriangle, CheckCircle2, Info, Layout } from "lucide-react";

export const modalExamples = [
  {
    title: "Semantic Variants",
    description: "Trigger status-specific modals with consistent styling.",
    code: `const [activeModal, setActiveModal] = useState(null);

<Button variant="outline" onClick={() => openModal("success")}>Success</Button>

<Modal
  isOpen={activeModal?.isOpen}
  onClose={closeModal}
  variant={activeModal?.variant}
  title="Operation Successful"
  description="All database migrations have been executed correctly."
/>`,
    actions: [
      {
        label: "Success",
        variant: "success",
        icon: <CheckCircle2 size={16} />,
        className: "border-success/30 text-success hover:bg-success/10"
      },
      {
        label: "Info",
        variant: "info",
        icon: <Info size={16} />,
        className: "border-info/30 text-info hover:bg-info/10"
      },
      {
        label: "Warning",
        variant: "warning",
        icon: <AlertTriangle size={16} />,
        className: "border-warning/30 text-warning hover:bg-warning/10"
      },
      {
        label: "Danger",
        variant: "danger",
        icon: <AlertCircle size={16} />,
        className: "border-danger/30 text-danger hover:bg-danger/10"
      }
    ]
  },
  {
    title: "Custom Body",
    description: "Inject custom content and layout inside the modal body.",
    code: `<Modal
  isOpen={isOpen}
  onClose={closeModal}
  variant="info"
  title="Invite collaborators"
  description="Add teammates and assign roles."
>
  <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50">
    Custom content goes here.
  </div>
</Modal>`,
    actions: [
      {
        label: "Open Custom",
        variant: "info",
        icon: <Layout size={16} />,
        className: "border-neutral-200 text-neutral-700 hover:bg-neutral-100",
        showBody: true
      }
    ]
  }
];

export const modalProps = [
  {
    prop: "isOpen",
    type: "boolean",
    default: "false",
    description: "Controls whether the modal is visible."
  },
  {
    prop: "onClose",
    type: "() => void",
    default: "-",
    description: "Callback fired when the modal requests to close."
  },
  {
    prop: "title",
    type: "string",
    default: "-",
    description: "Primary title displayed in the modal header."
  },
  {
    prop: "description",
    type: "string",
    default: "undefined",
    description: "Optional supporting description under the title."
  },
  {
    prop: "variant",
    type: "'info' | 'success' | 'warning' | 'danger'",
    default: "'info'",
    description: "Semantic style variant for icon and accents."
  },
  {
    prop: "children",
    type: "React.ReactNode",
    default: "undefined",
    description: "Custom content rendered inside the modal body."
  }
];
