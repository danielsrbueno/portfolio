import { cn } from "@/lib/utils";
import React from "react";

export default function TechText({className, children }: React.ComponentProps<"div">) {
  return (
    <span className={cn("inline font-mono font-medium tracking-tighter", className)}>{children}</span>
  )
}