import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-forest-soft text-forest",
        leaf: "bg-leaf-soft text-[#3f6b2e]",
        sun: "bg-sun-soft text-[#7a5a08]",
        outline: "border border-line bg-white text-muted",
        dark: "bg-forest text-white",
        // disease categories
        FUNGAL: "bg-[#efe7f6] text-[#5b3a7a]",
        BACTERIAL: "bg-[#fbe6e3] text-[#9a2f1f]",
        VIRAL: "bg-[#e3edf8] text-[#1f4f86]",
        PEST: "bg-sun-soft text-[#7a5a08]",
        OTHER: "bg-[#eceee4] text-muted",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
