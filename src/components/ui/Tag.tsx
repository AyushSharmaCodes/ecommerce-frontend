import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Tag Component Variants:
 * - default: General purpose tags (product tags, filters)
 * - category: Category labels for products/events/blogs
 * - new: "NEW" product indicator
 * - status: Event/order status indicators
 * - discount: Price discount labels
 * - info: Informational tags
 * - outline: Outlined style for secondary emphasis
 */
const tagVariants = cva(
  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-secondary/90 text-secondary-foreground hover:bg-secondary backdrop-blur-sm",
        category:
          "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20",
        new: "bg-accent text-accent-foreground font-bold hover:bg-accent/90",
        status: "bg-muted text-muted-foreground border border-border",
        discount:
          "bg-destructive text-destructive-foreground font-semibold hover:bg-destructive/90",
        info: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        success:
          "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800",
        warning:
          "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800",
      },
      size: {
        default: "text-xs px-2 py-0.5",
        sm: "text-[10px] px-1.5 py-0.5",
        lg: "text-sm px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

function Tag({ className, variant, size, ...props }: TagProps) {
  return (
    <span
      className={cn(tagVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Tag, tagVariants };
