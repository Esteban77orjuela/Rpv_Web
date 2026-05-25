// Botón base del diseño. Variantes: default, outline, ghost, link, white
import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "white";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-[4px] text-[12px] font-bold uppercase tracking-[2px] ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          {
            "bg-foreground text-background hover:bg-foreground/90": variant === "default",
            "border border-foreground/30 bg-transparent hover:bg-foreground/5 text-foreground": variant === "outline",
            "hover:bg-white/10 text-foreground": variant === "ghost",
            "text-foreground underline-offset-4 hover:underline": variant === "link",
            "bg-white text-black hover:bg-gray-200": variant === "white",
            "h-[54px] px-10": size === "default",
            "h-10 rounded-[4px] px-4": size === "sm",
            "h-[60px] rounded-[4px] px-12 text-[13px]": size === "lg",
            "h-12 w-12": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
