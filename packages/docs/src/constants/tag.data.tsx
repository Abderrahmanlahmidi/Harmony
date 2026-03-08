import { Tag } from "harmony-react-ui";

export const tagExamples = [
  {
    title: "Variants",
    description: "Different visual tones for tags and chips.",
    code: `import { Tag } from "harmony-react-ui";

export default function TagVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Tag>Default</Tag>
      <Tag variant="primary">Primary</Tag>
      <Tag variant="secondary">Secondary</Tag>
      <Tag variant="success">Success</Tag>
      <Tag variant="warning">Warning</Tag>
      <Tag variant="danger">Danger</Tag>
      <Tag variant="outline">Outline</Tag>
    </div>
  );
}`,
    children: (
      <div className="flex flex-wrap gap-3">
        <Tag>Default</Tag>
        <Tag variant="primary">Primary</Tag>
        <Tag variant="secondary">Secondary</Tag>
        <Tag variant="success">Success</Tag>
        <Tag variant="warning">Warning</Tag>
        <Tag variant="danger">Danger</Tag>
        <Tag variant="outline">Outline</Tag>
      </div>
    )
  },
  {
    title: "Removable",
    description: "Add remove affordances for interactive chips.",
    code: `import { Tag } from "harmony-react-ui";

export default function RemovableTags() {
  return (
    <Tag variant="neutral" onRemove={() => {}}>
      Filters
    </Tag>
  );
}`,
    children: (
      <Tag variant="neutral" onRemove={() => {}}>
        Filters
      </Tag>
    )
  }
];

export const tagProps = [
  { prop: "variant", type: "'default' | 'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline'", default: "'default'", description: "Visual variant." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tag size." },
  { prop: "icon", type: "React.ReactNode", default: "undefined", description: "Optional leading icon." },
  { prop: "onRemove", type: "() => void", default: "undefined", description: "Show remove button and callback." },
];
