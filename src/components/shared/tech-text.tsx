import { cn } from "@/lib/utils";
import React from "react";

export default function TechText({text, className}: {text?: string, className?: React.HTMLAttributes<HTMLSpanElement>["className"]}) {
  return (
    <span className={cn("inline font-mono italic tracking-tighter", className)}>{text}</span>
  )
}