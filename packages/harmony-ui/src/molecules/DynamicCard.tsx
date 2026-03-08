import { forwardRef } from "react";
import { cn } from "../utils/cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardSubtitle,
  CardTitle,
  type CardProps,
  type CardImageProps,
} from "../atoms/Card";

export interface DynamicCardImage {
  src: string;
  alt?: string;
  aspectRatio?: CardImageProps["aspectRatio"];
}

export interface DynamicCardProps extends Omit<CardProps, "children"> {
  title: string;
  subtitle?: string;
  description?: string;
  badge?: React.ReactNode;
  icon?: React.ReactNode;
  image?: DynamicCardImage;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  headerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
}

export const DynamicCard = forwardRef<HTMLDivElement, DynamicCardProps>(
  (
    {
      title,
      subtitle,
      description,
      badge,
      icon,
      image,
      footer,
      children,
      headerClassName,
      contentClassName,
      footerClassName,
      className,
      variant = "default",
      hoverable = true,
      loading = false,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        variant={variant}
        hoverable={hoverable}
        loading={loading}
        className={cn("overflow-hidden", className)}
        {...props}
      >
        {image && (
          <CardImage
            src={image.src}
            alt={image.alt || title}
            aspectRatio={image.aspectRatio}
          />
        )}

        <CardHeader className={cn("gap-3", headerClassName)}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {icon && (
                <div className="w-11 h-11 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-700">
                  {icon}
                </div>
              )}
              <div className="space-y-1">
                {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
                <CardTitle className="text-xl">{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
              </div>
            </div>
            {badge && <div className="shrink-0">{badge}</div>}
          </div>
        </CardHeader>

        {children && (
          <CardContent className={cn("pt-0", contentClassName)}>
            {children}
          </CardContent>
        )}

        {footer && (
          <CardFooter className={cn("pt-4", footerClassName)}>
            {footer}
          </CardFooter>
        )}
      </Card>
    );
  }
);

DynamicCard.displayName = "DynamicCard";
