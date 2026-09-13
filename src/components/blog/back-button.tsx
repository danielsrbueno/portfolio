"use client";

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function BackButton() {
  const router = useRouter()

  return (
    <div
      onClick={() => router.push("/blog")}
      className="absolute top-4 left-4 z-40 text-zinc-200 hover:text-zinc-50 cursor-pointer transition-all"
    >
      <ArrowLeft width={28} height={28} />
    </div>
  )
}