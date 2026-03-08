import { Badge, type DataTableColumn } from "harmony-react-ui";

export interface TeamMemberRow {
  id: number;
  name: string;
  role: string;
  email: string;
  status: "Active" | "Busy" | "Offline" | "On Hold";
  lastActive: string;
  tasksCompleted: number;
  tasksTotal: number;
}

export const dataTableRows: TeamMemberRow[] = [
  {
    id: 1,
    name: "Amina El Idrissi",
    role: "Product Designer",
    email: "amina@harmony.io",
    status: "Active",
    lastActive: "2h ago",
    tasksCompleted: 18,
    tasksTotal: 24,
  },
  {
    id: 2,
    name: "Youssef Amrani",
    role: "Frontend Engineer",
    email: "youssef@harmony.io",
    status: "Busy",
    lastActive: "35m ago",
    tasksCompleted: 12,
    tasksTotal: 18,
  },
  {
    id: 3,
    name: "Salma Benali",
    role: "UX Researcher",
    email: "salma@harmony.io",
    status: "Active",
    lastActive: "1d ago",
    tasksCompleted: 9,
    tasksTotal: 12,
  },
  {
    id: 4,
    name: "Omar Tazi",
    role: "QA Engineer",
    email: "omar@harmony.io",
    status: "On Hold",
    lastActive: "3d ago",
    tasksCompleted: 4,
    tasksTotal: 10,
  },
  {
    id: 5,
    name: "Lina Zahra",
    role: "Content Strategist",
    email: "lina@harmony.io",
    status: "Active",
    lastActive: "6h ago",
    tasksCompleted: 14,
    tasksTotal: 16,
  },
  {
    id: 6,
    name: "Rami Haddad",
    role: "Product Manager",
    email: "rami@harmony.io",
    status: "Busy",
    lastActive: "10m ago",
    tasksCompleted: 20,
    tasksTotal: 26,
  },
  {
    id: 7,
    name: "Nour El Khatib",
    role: "Data Analyst",
    email: "nour@harmony.io",
    status: "Offline",
    lastActive: "5d ago",
    tasksCompleted: 6,
    tasksTotal: 15,
  },
  {
    id: 8,
    name: "Samir Qadiri",
    role: "Backend Engineer",
    email: "samir@harmony.io",
    status: "Active",
    lastActive: "4h ago",
    tasksCompleted: 11,
    tasksTotal: 17,
  },
  {
    id: 9,
    name: "Hana Raji",
    role: "Support Lead",
    email: "hana@harmony.io",
    status: "Active",
    lastActive: "1h ago",
    tasksCompleted: 8,
    tasksTotal: 11,
  },
  {
    id: 10,
    name: "Khalid Cherkaoui",
    role: "Growth Marketer",
    email: "khalid@harmony.io",
    status: "On Hold",
    lastActive: "2d ago",
    tasksCompleted: 7,
    tasksTotal: 13,
  },
  {
    id: 11,
    name: "Maya Lakhdar",
    role: "Brand Designer",
    email: "maya@harmony.io",
    status: "Active",
    lastActive: "30m ago",
    tasksCompleted: 15,
    tasksTotal: 19,
  },
  {
    id: 12,
    name: "Adil Mouline",
    role: "Solutions Architect",
    email: "adil@harmony.io",
    status: "Offline",
    lastActive: "1w ago",
    tasksCompleted: 5,
    tasksTotal: 14,
  },
];

const statusVariantMap: Record<TeamMemberRow["status"], "success" | "warning" | "danger" | "neutral"> = {
  Active: "success",
  Busy: "warning",
  "On Hold": "danger",
  Offline: "neutral",
};

export const dataTableColumns: DataTableColumn<TeamMemberRow>[] = [
  {
    header: "Member",
    accessor: (row) => (
      <div className="flex flex-col">
        <span className="font-semibold text-neutral-900">{row.name}</span>
        <span className="text-xs text-neutral-500">{row.email}</span>
      </div>
    ),
    sortAccessor: "name",
    sortable: true,
  },
  {
    header: "Role",
    accessor: "role",
    sortable: true,
  },
  {
    header: "Status",
    accessor: (row) => (
      <Badge variant={statusVariantMap[row.status]} size="sm">
        {row.status}
      </Badge>
    ),
    sortAccessor: "status",
    sortable: true,
  },
  {
    header: "Last Active",
    accessor: "lastActive",
    sortable: true,
  },
  {
    header: "Tasks",
    accessor: (row) => `${row.tasksCompleted}/${row.tasksTotal}`,
    sortAccessor: (row) => row.tasksCompleted,
    sortable: true,
  },
];

export const dataTableExample = {
  title: "Dynamic Team Table",
  description: "Search, sort, paginate, and select rows with zero extra wiring.",
  code: `import { DataTable, Badge } from "harmony-react-ui";

const rows = [
  { id: 1, name: "Amina", role: "Designer", status: "Active", email: "amina@harmony.io" },
  { id: 2, name: "Youssef", role: "Engineer", status: "Busy", email: "youssef@harmony.io" },
];

const columns = [
  { header: "Member", accessor: "name", sortable: true },
  { header: "Role", accessor: "role", sortable: true },
  {
    header: "Status",
    accessor: (row) => <Badge variant="success" size="sm">{row.status}</Badge>,
    sortAccessor: "status",
    sortable: true,
  },
];

export default function TeamTable() {
  return (
    <DataTable
      title="Team Members"
      description="Track roles, status, and activity."
      data={rows}
      columns={columns}
      searchable
      searchKeys={["name", "email", "role", "status"]}
      selectable
      pageSize={6}
      pageSizeOptions={[6, 12, 24]}
    />
  );
}`,
};

export const dataTableProps = [
  { prop: "data", type: "T[]", default: "-", description: "Array of row objects to render." },
  { prop: "columns", type: "DataTableColumn<T>[]", default: "-", description: "Column definitions with header and accessor." },
  { prop: "title", type: "string", default: "undefined", description: "Optional table title." },
  { prop: "description", type: "string", default: "undefined", description: "Optional description text under title." },
  { prop: "searchable", type: "boolean", default: "true", description: "Enables the search input and filtering." },
  { prop: "searchKeys", type: "Array<keyof T>", default: "undefined", description: "Limit search to specific fields." },
  { prop: "searchPlaceholder", type: "string", default: "\"Search...\"", description: "Placeholder for the search input." },
  { prop: "pageSize", type: "number", default: "8", description: "Rows per page when pagination is enabled." },
  { prop: "pageSizeOptions", type: "number[]", default: "undefined", description: "Show a page size selector with these options." },
  { prop: "showPagination", type: "boolean", default: "true", description: "Show pagination controls and footer." },
  { prop: "selectable", type: "boolean", default: "false", description: "Adds row selection checkboxes." },
  { prop: "onSelectionChange", type: "(rows: T[]) => void", default: "undefined", description: "Callback when selection changes." },
  { prop: "rowActions", type: "(row: T) => React.ReactNode", default: "undefined", description: "Custom actions rendered in the last column." },
  { prop: "showActions", type: "boolean", default: "true", description: "Show the default actions column when no custom actions are provided." },
  { prop: "toolbarActions", type: "React.ReactNode", default: "undefined", description: "Extra controls rendered in the header toolbar." },
  { prop: "emptyState", type: "React.ReactNode", default: "\"No results found.\"", description: "Custom empty state content." },
];
