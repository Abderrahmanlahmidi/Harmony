import { AlertCircle, AlertTriangle, Bell, CheckCircle2, Info } from "lucide-react";

export const toastExamples = [
  {
    title: "Quick Toast",
    description: "Trigger a toast anywhere using the hook.",
    code: `import { useToast } from "harmony-react-ui";

const { toast } = useToast();

toast.info("System preferences saved!");`,
    actions: [
      {
        label: "Show Info Toast",
        type: "info",
        message: "System preferences saved!",
        icon: <Bell size={16} />
      }
    ]
  },
  {
    title: "Status Variants",
    description: "Use semantic variants for success, error, warning, and info.",
    code: `toast.success("Payment processed successfully!");
toast.error("Connection failed. Try again.");
toast.warning("Your storage is almost full.");
toast.info("A new update is available.");`,
    actions: [
      {
        label: "Success",
        type: "success",
        message: "Payment processed successfully!",
        icon: <CheckCircle2 size={16} />,
        className: "border-success/30 text-success hover:bg-success/10"
      },
      {
        label: "Error",
        type: "error",
        message: "Connection failed. Try again.",
        icon: <AlertCircle size={16} />,
        className: "border-danger/30 text-danger hover:bg-danger/10"
      },
      {
        label: "Warning",
        type: "warning",
        message: "Your storage is almost full.",
        icon: <AlertTriangle size={16} />,
        className: "border-warning/30 text-warning hover:bg-warning/10"
      },
      {
        label: "Info",
        type: "info",
        message: "A new update is available.",
        icon: <Info size={16} />,
        className: "border-info/30 text-info hover:bg-info/10"
      }
    ]
  },
  {
    title: "Duration Control",
    description: "Customize how long a toast stays visible.",
    code: `toast.warning("Sync in progress...", 8000);
toast.info("Pinned toast", Infinity);`,
    actions: [
      {
        label: "Long Duration",
        type: "warning",
        message: "Sync in progress...",
        duration: 8000,
        icon: <AlertTriangle size={16} />,
        className: "border-warning/30 text-warning hover:bg-warning/10"
      },
      {
        label: "Pinned Toast",
        type: "info",
        message: "Pinned toast",
        duration: Infinity,
        icon: <Info size={16} />,
        className: "border-info/30 text-info hover:bg-info/10"
      }
    ]
  }
];

export const toastApi = [
  {
    method: "toast.success",
    signature: "(message: string, duration?: number)",
    description: "Show a success toast."
  },
  {
    method: "toast.error",
    signature: "(message: string, duration?: number)",
    description: "Show an error toast."
  },
  {
    method: "toast.warning",
    signature: "(message: string, duration?: number)",
    description: "Show a warning toast."
  },
  {
    method: "toast.info",
    signature: "(message: string, duration?: number)",
    description: "Show an info toast."
  }
];

export const toastProviderProps = [
  {
    prop: "children",
    type: "React.ReactNode",
    default: "-",
    description: "Wrap your app to provide the toast context."
  }
];
