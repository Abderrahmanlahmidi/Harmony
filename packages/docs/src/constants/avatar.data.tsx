import { Avatar } from "harmony-react-ui";

export const avatarExamples = [
  {
    title: "Sizes",
    description: "Small to extra-large avatar sizes.",
    code: `import { Avatar } from "harmony-react-ui";

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-4">
      <Avatar name="Amina El Idrissi" size="sm" />
      <Avatar name="Amina El Idrissi" size="md" />
      <Avatar name="Amina El Idrissi" size="lg" />
      <Avatar name="Amina El Idrissi" size="xl" />
    </div>
  );
}`,
    children: (
      <div className="flex items-center gap-4">
        <Avatar name="Amina El Idrissi" size="sm" />
        <Avatar name="Amina El Idrissi" size="md" />
        <Avatar name="Amina El Idrissi" size="lg" />
        <Avatar name="Amina El Idrissi" size="xl" />
      </div>
    )
  },
  {
    title: "With Status",
    description: "Show presence states using the status indicator.",
    code: `import { Avatar } from "harmony-react-ui";

export default function AvatarStatus() {
  return (
    <div className="flex items-center gap-4">
      <Avatar name="Nour" status="online" />
      <Avatar name="Omar" status="busy" />
      <Avatar name="Lina" status="away" />
      <Avatar name="Salma" status="offline" />
    </div>
  );
}`,
    children: (
      <div className="flex items-center gap-4">
        <Avatar name="Nour" status="online" />
        <Avatar name="Omar" status="busy" />
        <Avatar name="Lina" status="away" />
        <Avatar name="Salma" status="offline" />
      </div>
    )
  }
];

export const avatarProps = [
  { prop: "src", type: "string", default: "undefined", description: "Image source URL." },
  { prop: "name", type: "string", default: "undefined", description: "Name used for initials." },
  { prop: "fallback", type: "React.ReactNode", default: "undefined", description: "Custom fallback content." },
  { prop: "size", type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: "Avatar size." },
  { prop: "shape", type: "'circle' | 'square'", default: "'circle'", description: "Avatar shape." },
  { prop: "status", type: "'online' | 'offline' | 'busy' | 'away'", default: "undefined", description: "Status indicator dot." },
];
