import { List, ListItem } from "harmony-react-ui";
import { CheckCircle2, Clock, MessageSquare } from "lucide-react";

export const listExamples = [
  {
    title: "Activity List",
    description: "Simple list items with icons and metadata.",
    code: `import { List, ListItem } from "harmony-react-ui";
import { CheckCircle2 } from "lucide-react";

export default function ActivityList() {
  return (
    <List>
      <ListItem
        title="Design review completed"
        description="Landing page approved by product."
        icon={<CheckCircle2 size={18} />}
        meta="Today"
      />
    </List>
  );
}`,
    children: (
      <List>
        <ListItem
          title="Design review completed"
          description="Landing page approved by product."
          icon={<CheckCircle2 size={18} />}
          meta="Today"
        />
        <ListItem
          title="Client feedback"
          description="Waiting on final logo assets."
          icon={<MessageSquare size={18} />}
          meta="2h ago"
        />
        <ListItem
          title="Sprint planning"
          description="Team sync scheduled for Monday."
          icon={<Clock size={18} />}
          meta="Tomorrow"
        />
      </List>
    )
  }
];

export const listProps = [
  { prop: "bordered", type: "boolean", default: "false", description: "Adds divider and container border." },
];

export const listItemProps = [
  { prop: "title", type: "string", default: "-", description: "Primary text." },
  { prop: "description", type: "string", default: "undefined", description: "Supporting text." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Leading icon." },
  { prop: "meta", type: "React.ReactNode", default: "undefined", description: "Right-side meta label." },
  { prop: "action", type: "React.ReactNode", default: "undefined", description: "Right-side action element." },
];
