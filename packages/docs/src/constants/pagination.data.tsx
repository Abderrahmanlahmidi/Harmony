import { Pagination, Badge, Button } from "harmony-react-ui";
import { ListFilter } from "lucide-react";

export const paginationExamples = [
  {
    title: "Default Pagination",
    description: "Standard navigation with edge controls and ellipses.",
    code: `import { Pagination } from "harmony-react-ui";

<Pagination totalPages={18} defaultPage={3} />;`,
    children: (
      <Pagination totalPages={18} defaultPage={3} />
    ),
  },
  {
    title: "Jump Controls",
    description: "Enable quick jumps across long page lists.",
    code: `import { Pagination } from "harmony-react-ui";

<Pagination
  totalPages={42}
  defaultPage={12}
  showJump
  siblingCount={1}
  boundaryCount={1}
/>;`,
    children: (
      <Pagination totalPages={42} defaultPage={12} showJump siblingCount={1} boundaryCount={1} />
    ),
  },
  {
    title: "Muted Compact",
    description: "A compact layout for dense tables and admin lists.",
    code: `<Pagination
  totalPages={9}
  defaultPage={5}
  size="sm"
  variant="ghost"
  showEdges={false}
/>;`,
    children: (
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Badge variant="neutral">42 items</Badge>
          <Button variant="outline" size="sm" leftIcon={<ListFilter size={14} />}>
            Filters
          </Button>
        </div>
        <Pagination
          totalPages={9}
          defaultPage={5}
          size="sm"
          variant="ghost"
          showEdges={false}
        />
      </div>
    ),
  },
];

export const paginationProps = [
  { prop: "totalPages", type: "number", default: "-", description: "Total number of pages available." },
  { prop: "page", type: "number", default: "undefined", description: "Controlled current page." },
  { prop: "defaultPage", type: "number", default: "1", description: "Initial page for uncontrolled usage." },
  { prop: "onPageChange", type: "(page: number) => void", default: "undefined", description: "Callback fired when the page changes." },
  { prop: "siblingCount", type: "number", default: "1", description: "Number of pages to show on each side of the current page." },
  { prop: "boundaryCount", type: "number", default: "1", description: "Number of pages to show at the start and end." },
  { prop: "showEdges", type: "boolean", default: "true", description: "Show first/last page controls." },
  { prop: "showJump", type: "boolean", default: "false", description: "Make ellipsis buttons jump across pages." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Control button sizing." },
  { prop: "variant", type: "'default' | 'ghost'", default: "'default'", description: "Visual style of the pagination buttons." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable all pagination controls." },
  { prop: "className", type: "string", default: "undefined", description: "Additional classes for the container." },
];
