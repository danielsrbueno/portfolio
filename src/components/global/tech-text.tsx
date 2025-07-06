import { cn } from "@/lib/utils";

export default function TechText({text, className = ""}: {text?: string, className?: string}) {
  return (
    <p className={cn("inline font-mono italic tracking-tighter", className)}>{text}</p>
  )
}