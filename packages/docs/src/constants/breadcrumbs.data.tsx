import { Breadcrumbs, Badge, Button } from "harmony-react-ui";
import { Home, Folder, FileText, Settings, ShieldCheck } from "lucide-react";

export const breadcrumbsExamples = [
  {
    title: "Standard Navigation",
    description: "Breadcrumb trail for nested pages and sections.",
    code: `import { Breadcrumbs } from "harmony-react-ui";
import { Home, Folder, FileText } from "lucide-react";

const items = [
  { label: "Home", href: "/", icon: <Home size={14} /> },
  { label: "Projects", href: "/projects", icon: <Folder size={14} /> },
  { label: "Harmony UI", current: true, icon: <FileText size={14} /> }
];

<Breadcrumbs items={items} />;`,
    children: (
      <Breadcrumbs
        items={[
          { label: "Home", href: "#", icon: <Home size={14} /> },
          { label: "Projects", href: "#", icon: <Folder size={14} /> },
          { label: "Harmony UI", current: true, icon: <FileText size={14} /> },
        ]}
      />
    ),
  },
  {
    title: "Muted + Actions",
    description: "Use muted style and contextual actions near the trail.",
    code: `const items = [
  { label: "Settings", href: "/settings" },
  { label: "Security", current: true }
];

<Breadcrumbs items={items} variant="muted" />;`,
    children: (
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumbs
          variant="muted"
          items={[
            { label: "Settings", href: "#", icon: <Settings size={14} /> },
            { label: "Security", current: true, icon: <ShieldCheck size={14} /> },
          ]}
        />
        <div className="flex items-center gap-2">
          <Badge variant="neutral">Protected</Badge>
          <Button size="sm" variant="outline">
            Manage
          </Button>
        </div>
      </div>
    ),
  },
  {
    title: "Custom Separator",
    description: "Swap the default chevron with text or icons.",
    code: `<Breadcrumbs
  separator="/"
  items={[
    { label: "Design" },
    { label: "Guidelines" },
    { label: "Layout", current: true }
  ]}
/>;`,
    children: (
      <Breadcrumbs
        separator={<span className="text-neutral-400">/</span>}
        items={[
          { label: "Design", href: "#" },
          { label: "Guidelines", href: "#" },
          { label: "Layout", current: true },
        ]}
      />
    ),
  },
];

export const breadcrumbsProps = [
  { prop: "items", type: "BreadcrumbItem[]", default: "-", description: "Breadcrumb configuration array." },
  { prop: "separator", type: "React.ReactNode", default: "<ChevronRight />", description: "Custom separator between items." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Text size for the breadcrumb items." },
  { prop: "variant", type: "'default' | 'muted'", default: "'default'", description: "Color style for the trail." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the container." },
];

export const breadcrumbItemProps = [
  { prop: "label", type: "string", default: "-", description: "Text displayed for the breadcrumb." },
  { prop: "href", type: "string", default: "undefined", description: "Link target for navigable items." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Icon displayed before the label." },
  { prop: "current", type: "boolean", default: "false", description: "Marks the item as the current page." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable interaction for the item." },
  { prop: "onClick", type: "() => void", default: "undefined", description: "Click handler for non-link items." },
];
