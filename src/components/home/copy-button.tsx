"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function CopyButton({ text, textToBeCopied, className }: { text: string, textToBeCopied?: string, className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToBeCopied || text);
    setCopied(true);
    toast.success("Copiado para a área de transferência!", {
      duration: 3000,
    });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <Button
      variant="ghost"
      className={cn(className, "relative ml-2 rounded-sm p-3 cursor-pointer text-muted-foreground hover:text-accent-foreground")}
      onClick={handleCopy}
      aria-label={copied ? "Copiado" : "Copiar"}
    >
      <span className="sr-only">{copied ? "Copiado" : "Copiar"}</span>
      <Copy
        className={`h-4 w-4 transition-all duration-300 ${
          copied ? "scale-0" : "scale-100"
        }`}
      />
      <Check
        className={`absolute left-3 m-auto h-4 w-4 transition-all duration-300 ${
          copied ? "scale-100" : "scale-0"
        }`}
      />
      <p className="text-base">{text}</p>
    </Button>
  );
}