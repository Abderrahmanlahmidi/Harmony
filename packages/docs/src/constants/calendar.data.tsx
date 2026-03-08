import { Calendar } from "harmony-react-ui";

export const calendarExamples = [
  {
    title: "Basic Calendar",
    description: "Default monthly view with a selected date.",
    code: `import { Calendar } from "harmony-react-ui";

export default function BasicCalendar() {
  return <Calendar defaultValue="2026-02-12" />;
}`,
    children: (
      <div className="w-full max-w-sm">
        <Calendar defaultValue="2026-02-12" />
      </div>
    )
  },
  {
    title: "Range & Week Start",
    description: "Limit dates and start the week on Sunday.",
    code: `import { Calendar } from "harmony-react-ui";

export default function RangeCalendar() {
  return (
    <Calendar
      defaultValue="2026-02-16"
      min="2026-02-10"
      max="2026-02-24"
      startOfWeek={0}
    />
  );
}`,
    children: (
      <div className="w-full max-w-sm">
        <Calendar
          defaultValue="2026-02-16"
          min="2026-02-10"
          max="2026-02-24"
          startOfWeek={0}
        />
      </div>
    )
  }
];

export const calendarProps = [
  { prop: "value", type: "Date | string", default: "undefined", description: "Controlled selected date." },
  { prop: "defaultValue", type: "Date | string", default: "undefined", description: "Uncontrolled initial date." },
  { prop: "onChange", type: "(date: Date) => void", default: "undefined", description: "Callback on date selection." },
  { prop: "month", type: "number", default: "undefined", description: "Controlled month (0-11)." },
  { prop: "year", type: "number", default: "undefined", description: "Controlled year." },
  { prop: "onMonthChange", type: "(month: number, year: number) => void", default: "undefined", description: "Month navigation callback." },
  { prop: "min", type: "Date | string", default: "undefined", description: "Minimum selectable date." },
  { prop: "max", type: "Date | string", default: "undefined", description: "Maximum selectable date." },
  { prop: "startOfWeek", type: "0 | 1", default: "1", description: "Week starts on Sunday (0) or Monday (1)." },
];
