import { AreaChart, BarChart, LineChart, CircleChart } from "harmony-react-ui";

const lineSeries = [12, 18, 14, 22, 20, 28];
const areaSeries = [8, 14, 11, 19, 16, 24];
const barSeries = [6, 11, 9, 14, 12, 17];
const circleValue = 72;
const circleMax = 100;

const buildStats = (data: number[]) => {
  const total = data.reduce((sum, value) => sum + value, 0);
  const avg = total / data.length;
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  return [
    { label: "Total", value: total.toFixed(0) },
    { label: "Average", value: avg.toFixed(1) },
    { label: "Peak", value: max.toFixed(0) },
    { label: "Latest", value: latest.toFixed(0) },
  ];
};

const StatsRow = ({ stats }: { stats: { label: string; value: string }[] }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
    {stats.map((stat) => (
      <div
        key={stat.label}
        className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3"
      >
        <div className="text-xs text-neutral-500 font-medium uppercase tracking-wide">
          {stat.label}
        </div>
        <div className="text-lg font-semibold text-neutral-900">{stat.value}</div>
      </div>
    ))}
  </div>
);

export const chartExamples = [
  {
    title: "Line Chart",
    description: "Smooth trend line for time-based metrics.",
    code: `import { LineChart } from "harmony-react-ui";

export default function LineExample() {
  return <LineChart data={[12, 18, 14, 22, 20, 28]} animate />;
}`,
    children: (
      <div className="w-full max-w-xl space-y-6">
        <StatsRow stats={buildStats(lineSeries)} />
        <LineChart data={lineSeries} animate />
      </div>
    )
  },
  {
    title: "Area Chart",
    description: "Fill the trend area to highlight volume.",
    code: `import { AreaChart } from "harmony-react-ui";

export default function AreaExample() {
  return (
    <AreaChart
      data={[8, 14, 11, 19, 16, 24]}
      colorClassName="text-success"
      showGrid
      animate
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl space-y-6">
        <StatsRow stats={buildStats(areaSeries)} />
        <AreaChart data={areaSeries} colorClassName="text-success" showGrid animate />
      </div>
    )
  },
  {
    title: "Bar Chart",
    description: "Compact bars for comparisons across categories.",
    code: `import { BarChart } from "harmony-react-ui";

export default function BarExample() {
  return (
    <BarChart
      data={[6, 11, 9, 14, 12, 17]}
      colorClassName="text-warning"
      showGrid
      animate
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl space-y-6">
        <StatsRow stats={buildStats(barSeries)} />
        <BarChart data={barSeries} colorClassName="text-warning" showGrid animate />
      </div>
    )
  },
  {
    title: "Circle Chart",
    description: "Progress visualization with an animated ring and value label.",
    code: `import { CircleChart } from "harmony-react-ui";

export default function CircleExample() {
  return (
    <CircleChart
      value={72}
      max={100}
      size={180}
      label="Completion"
      animate
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl space-y-6 flex flex-col items-center text-center">
        <StatsRow
          stats={[
            { label: "Progress", value: "72%" },
            { label: "Remaining", value: "28%" },
            { label: "Goal", value: "100%" },
            { label: "Trend", value: "+6.4%" },
          ]}
        />
        <CircleChart value={circleValue} max={circleMax} size={180} label="Completion" animate />
      </div>
    )
  }
];

export const baseChartProps = [
  { prop: "data", type: "number[]", default: "-", description: "Series values to plot." },
  { prop: "height", type: "number", default: "160", description: "Chart height in pixels." },
  { prop: "colorClassName", type: "string", default: "'text-primary'", description: "Tailwind color class for strokes/fills." },
  { prop: "showGrid", type: "boolean", default: "true (Line/Area), false (Bar)", description: "Toggle horizontal grid lines." },
  { prop: "animate", type: "boolean", default: "true", description: "Enable Chart.js animations." },
  { prop: "animationDuration", type: "number", default: "0.8", description: "Animation duration in seconds (Chart.js)." },
  { prop: "animationDelay", type: "number", default: "0", description: "Animation delay in seconds (Chart.js)." },
  { prop: "className", type: "string", default: "undefined", description: "Additional wrapper classes." },
];

export const circleChartProps = [
  { prop: "value", type: "number", default: "-", description: "Current value for the progress ring." },
  { prop: "max", type: "number", default: "100", description: "Maximum value." },
  { prop: "size", type: "number", default: "160", description: "Chart width/height in pixels." },
  { prop: "strokeWidth", type: "number", default: "10", description: "Ring thickness." },
  { prop: "colorClassName", type: "string", default: "'text-primary'", description: "Tailwind color class for the ring." },
  { prop: "trackClassName", type: "string", default: "'text-neutral-200'", description: "Tailwind color class for the track." },
  { prop: "showValue", type: "boolean", default: "true", description: "Show the value label inside the ring." },
  { prop: "label", type: "string", default: "undefined", description: "Helper label below the value." },
  { prop: "valueFormatter", type: "(value: number, max: number) => string", default: "undefined", description: "Custom formatter for the display value." },
  { prop: "animate", type: "boolean", default: "true", description: "Enable Chart.js animations." },
  { prop: "animationDuration", type: "number", default: "0.8", description: "Animation duration in seconds (Chart.js)." },
  { prop: "animationDelay", type: "number", default: "0", description: "Animation delay in seconds (Chart.js)." },
  { prop: "className", type: "string", default: "undefined", description: "Additional wrapper classes." },
];
