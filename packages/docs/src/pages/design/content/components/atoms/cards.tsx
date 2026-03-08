import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardSubtitle,
  CardTitle,
  DynamicCard,
} from "harmony-react-ui";
import {
  ArrowRight,
  Heart,
  Palette,
  Play,
  Share2,
  Zap,
} from "lucide-react";

import CodeBlock from "../CodeBlock";
import { PageHeader } from "../PageHeader";
import { HARMONY_VERSION } from "../../../../../constants/common";

const variantSamples = [
  {
    title: "Default",
    description: "Base surface for most layouts.",
    variant: "default" as const,
  },
  {
    title: "Elevated",
    description: "Higher emphasis with deeper shadow.",
    variant: "elevated" as const,
    className: "text-primary",
  },
  {
    title: "Outline",
    description: "Wireframe style for light surfaces.",
    variant: "outline" as const,
  },
  {
    title: "Ghost",
    description: "Subtle background for dense layouts.",
    variant: "ghost" as const,
  },
  {
    title: "Glass",
    description: "Frosted surface for media-heavy sections.",
    variant: "glass" as const,
    className: "bg-primary/5 border-primary/10",
  },
];

const dynamicCardData = [
  {
    id: 1,
    title: "Sprint Velocity",
    subtitle: "Analytics",
    description: "Track weekly throughput and team delivery pace.",
    status: "Live",
    icon: <Zap className="w-5 h-5 text-primary" />,
    metric: "128 pts",
    trend: "+12%",
    trendColor: "text-success",
  },
  {
    id: 2,
    title: "Design Review",
    subtitle: "Creative Ops",
    description: "Latest UI kits ready for stakeholder feedback.",
    status: "Review",
    icon: <Palette className="w-5 h-5 text-secondary" />,
    metric: "6 boards",
    trend: "Due Friday",
    trendColor: "text-neutral-500",
  },
];

const cardProps = [
  {
    prop: "variant",
    type: "'default' | 'outline' | 'ghost' | 'elevated' | 'glass'",
    default: "'default'",
    description: "Visual surface style of the card.",
  },
  {
    prop: "hoverable",
    type: "boolean",
    default: "false",
    description: "Adds a lift and shadow on hover.",
  },
  {
    prop: "loading",
    type: "boolean",
    default: "false",
    description: "Shows a loading overlay on top of the card.",
  },
  {
    prop: "className",
    type: "string",
    default: "undefined",
    description: "Additional CSS classes for custom styling.",
  },
  {
    prop: "children",
    type: "React.ReactNode",
    default: "-",
    description: "Card content.",
  },
];

const cardImageProps = [
  {
    prop: "src",
    type: "string",
    default: "-",
    description: "Image source URL.",
  },
  {
    prop: "alt",
    type: "string",
    default: "undefined",
    description: "Alternative text for the image.",
  },
  {
    prop: "aspectRatio",
    type: "'auto' | 'video' | 'square' | 'portrait'",
    default: "'auto'",
    description: "Aspect ratio container for the image.",
  },
];

const dynamicCardProps = [
  {
    prop: "title",
    type: "string",
    default: "-",
    description: "Primary card title.",
  },
  {
    prop: "subtitle",
    type: "string",
    default: "undefined",
    description: "Optional uppercase subtitle.",
  },
  {
    prop: "description",
    type: "string",
    default: "undefined",
    description: "Supporting description text.",
  },
  {
    prop: "badge",
    type: "React.ReactNode",
    default: "undefined",
    description: "Right-aligned badge or status element.",
  },
  {
    prop: "icon",
    type: "React.ReactNode",
    default: "undefined",
    description: "Leading icon or avatar.",
  },
  {
    prop: "image",
    type: "{ src: string; alt?: string; aspectRatio?: CardImageProps['aspectRatio'] }",
    default: "undefined",
    description: "Optional top image configuration.",
  },
  {
    prop: "footer",
    type: "React.ReactNode",
    default: "undefined",
    description: "Footer content rendered in CardFooter.",
  },
  {
    prop: "children",
    type: "React.ReactNode",
    default: "undefined",
    description: "Main body content rendered in CardContent.",
  },
  {
    prop: "variant",
    type: "CardProps['variant']",
    default: "'default'",
    description: "Card surface style.",
  },
  {
    prop: "hoverable",
    type: "boolean",
    default: "true",
    description: "Enable hover lift effect.",
  },
  {
    prop: "loading",
    type: "boolean",
    default: "false",
    description: "Show loading overlay.",
  },
];

export default function CardsPage() {
  return (
    <div className="space-y-16 max-w-6xl mx-auto p-12 pb-40">
      { }
      <PageHeader
        category="Components"
        title="Cards"
        description="A versatile surface for grouping content, media, and actions. Built for clarity, hierarchy, and reuse."
        version={HARMONY_VERSION}
        badgeVariant="primary"
      />

      { }
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Interactive Preview
        </h2>

        <CodeBlock
          title="Composable Structure"
          description="Compose cards with subcomponents for consistent spacing and typography."
          code={`<Card>
  <CardHeader>
    <CardSubtitle>Section</CardSubtitle>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Short supporting copy.</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardFooter>Actions</CardFooter>
</Card>`}
        >
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardSubtitle>Overview</CardSubtitle>
              <CardTitle>Card Anatomy</CardTitle>
              <CardDescription>Use header, content, and footer slots.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-neutral-500">
                Content goes here. Keep it concise for quick scanning.
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button size="sm" variant="outline">
                Action
              </Button>
            </CardFooter>
          </Card>
        </CodeBlock>

        <CodeBlock
          title="Surface Styles"
          description="Use variants to control elevation and visual weight."
          code={`<Card variant="default" />\n<Card variant="elevated" />\n<Card variant="outline" />\n<Card variant="ghost" />\n<Card variant="glass" />`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {variantSamples.map((variant) => (
              <Card
                key={variant.title}
                variant={variant.variant}
                className={variant.className}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">{variant.title}</CardTitle>
                  <CardDescription>{variant.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </CodeBlock>

        <CodeBlock
          title="Newsletter Interaction"
          description="Combine subtitles, titles, and actions in a compact layout."
          code={`<Card hoverable>
  <CardHeader>
    <CardSubtitle>Daily Insight</CardSubtitle>
    <CardTitle>The Future of AI</CardTitle>
    <CardDescription>Short supporting copy.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button>Read More</Button>
  </CardFooter>
</Card>`}
        >
          <Card hoverable className="max-w-md w-full overflow-hidden border-primary/20 bg-primary/5">
            <CardHeader className="flex-row items-start justify-between">
              <div className="space-y-1">
                <CardSubtitle>Tech Trends 2026</CardSubtitle>
                <CardTitle className="text-2xl">Hyper-Agentic Systems</CardTitle>
                <CardDescription>
                  Exploring how autonomous AI is reshaping workflows.
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="w-10 h-10 p-0 rounded-full">
                <Share2 className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardFooter className="border-none pt-0">
              <Button size="sm" className="gap-2 px-6 rounded-full">
                Read Article <ArrowRight className="w-4 h-4" />
              </Button>
            </CardFooter>
          </Card>
        </CodeBlock>

        <CodeBlock
          title="Media Integration"
          description="Image, overlays, and footer actions in one layout."
          code={`<Card hoverable>
  <CardImage src="..." aspectRatio="video" />
  <CardHeader>...</CardHeader>
  <CardFooter>...</CardFooter>
</Card>`}
        >
          <Card hoverable className="w-full max-w-sm group shadow-2xl shadow-primary/5">
            <div className="relative overflow-hidden">
              <CardImage
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800"
                aspectRatio="video"
              />
              <div className="absolute inset-0 bg-neutral-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform shadow-xl">
                  <Play className="w-6 h-6 text-primary fill-primary ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                  12:45
                </div>
              </div>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg leading-snug">
                Designing Motion Systems for the Modern Web
              </CardTitle>
              <div className="flex items-center gap-3 mt-3">
                <div className="w-8 h-8 rounded-full bg-neutral-200" />
                <div className="text-xs font-bold">Studio Alpha</div>
              </div>
            </CardHeader>
            <CardFooter className="justify-between border-none pt-4">
              <div className="flex gap-4">
                <Heart className="w-4 h-4 text-neutral-400 hover:text-danger cursor-pointer transition-colors" />
                <Share2 className="w-4 h-4 text-neutral-400 cursor-pointer hover:text-primary transition-colors" />
              </div>
              <div className="text-[0.6rem] font-black text-neutral-400 uppercase tracking-widest">
                Sponsored
              </div>
            </CardFooter>
          </Card>
        </CodeBlock>

        <CodeBlock
          title="Dynamic Card Grid"
          description="Map a data array into reusable DynamicCard components."
          code={`import { DynamicCard, Badge, Button } from "harmony-react-ui";

const cards = [
  { title: "Sprint Velocity", subtitle: "Analytics", description: "Track weekly throughput.", status: "Live" },
];

export default function DynamicCardGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {cards.map((card) => (
        <DynamicCard
          key={card.title}
          title={card.title}
          subtitle={card.subtitle}
          description={card.description}
          badge={<Badge variant="success" size="sm">{card.status}</Badge>}
          footer={<Button size="sm" variant="outline">Details</Button>}
        />
      ))}
    </div>
  );
}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {dynamicCardData.map((card) => (
              <DynamicCard
                key={card.id}
                title={card.title}
                subtitle={card.subtitle}
                description={card.description}
                icon={card.icon}
                badge={
                  <Badge
                    variant={
                      card.status === "Live"
                        ? "success"
                        : card.status === "In Progress"
                        ? "warning"
                        : "secondary"
                    }
                    size="sm"
                  >
                    {card.status}
                  </Badge>
                }
                footer={
                  <div className="flex items-center justify-between w-full">
                    <div className={`text-sm font-semibold ${card.trendColor}`}>
                      {card.metric} - {card.trend}
                    </div>
                    <Button size="sm" variant="outline" className="rounded-full">
                      Details
                    </Button>
                  </div>
                }
              />
            ))}
          </div>
        </CodeBlock>
      </section>

      { }
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-neutral-900 italic uppercase border-b border-neutral-200 pb-2">
          Props Reference
        </h2>

        <div className="overflow-x-auto rounded-xl border border-neutral-200">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="text-left p-4 font-semibold text-neutral-900">Prop</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {cardProps.map((row) => (
                <tr key={row.prop} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-primary font-medium">{row.prop}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.type}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.default}</td>
                  <td className="p-4 text-neutral-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-xl border border-neutral-200">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="text-left p-4 font-semibold text-neutral-900">
                  CardImage Prop
                </th>
                <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {cardImageProps.map((row) => (
                <tr key={row.prop} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-primary font-medium">{row.prop}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.type}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.default}</td>
                  <td className="p-4 text-neutral-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-xl border border-neutral-200">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="text-left p-4 font-semibold text-neutral-900">
                  DynamicCard Prop
                </th>
                <th className="text-left p-4 font-semibold text-neutral-900">Type</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Default</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {dynamicCardProps.map((row) => (
                <tr key={row.prop} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-primary font-medium">{row.prop}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.type}</td>
                  <td className="p-4 font-mono text-sm text-neutral-600">{row.default}</td>
                  <td className="p-4 text-neutral-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
