import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none focus-visible:ring-4 focus-visible:ring-leaf/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-forest text-white shadow-card hover:bg-forest-deep hover:shadow-lift",
        accent: "bg-sun text-ink shadow-card hover:bg-[#dfba57] hover:shadow-lift",
        outline: "border border-forest/20 bg-white text-forest hover:border-forest/40 hover:bg-forest-soft",
        secondary: "bg-leaf-soft text-forest hover:bg-forest-soft",
        ghost: "text-forest hover:bg-forest-soft",
        destructive: "bg-destructive text-white hover:bg-[#912018]",
        link: "rounded-md text-forest underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 text-base",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
