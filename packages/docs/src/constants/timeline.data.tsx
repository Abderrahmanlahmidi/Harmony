import { Timeline, TimelineItem } from "harmony-react-ui";
import { CheckCircle2, MessageSquare, Rocket } from "lucide-react";

export const timelineExamples = [
  {
    title: "Release Timeline",
    description: "Track progress with timeline milestones.",
    code: `import { Timeline, TimelineItem } from "harmony-react-ui";
import { Rocket } from "lucide-react";

export default function ReleaseTimeline() {
  return (
    <Timeline>
      <TimelineItem
        title="Launch Ready"
        time="Today"
        description="All checks passed."
        status="success"
        icon={<Rocket size={16} />}
      />
    </Timeline>
  );
}`,
    children: (
      <Timeline>
        <TimelineItem
          title="Launch Ready"
          time="Today"
          description="All checks passed. Release can be published."
          status="success"
          icon={<Rocket size={16} />}
        />
        <TimelineItem
          title="Content Review"
          time="Yesterday"
          description="Marketing assets prepared and approved."
          status="default"
          icon={<MessageSquare size={16} />}
        />
        <TimelineItem
          title="QA Completed"
          time="2 days ago"
          description="Regression suite finished with no blockers."
          status="success"
          icon={<CheckCircle2 size={16} />}
        />
      </Timeline>
    )
  }
];

export const timelineProps = [
  { prop: "children", type: "React.ReactNode", default: "-", description: "Timeline items." },
];

export const timelineItemProps = [
  { prop: "title", type: "string", default: "-", description: "Item title." },
  { prop: "time", type: "string", default: "undefined", description: "Meta time label." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting description." },
  { prop: "status", type: "'default' | 'success' | 'warning' | 'danger'", default: "'default'", description: "Status indicator color." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Leading icon." },
];
