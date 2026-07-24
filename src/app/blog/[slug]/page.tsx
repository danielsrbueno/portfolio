import { Article } from "@/components/blog/article-note";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import axios from "@/services/axios.service"
import { IArticle } from "@/constants/types"
import { redirect } from "next/navigation";
import CopyButton from "@/components/home/copy-button";

export default async function ArticlePage ({ params }: { params: Promise<{ slug: string }> }) {

  const { slug } = await params
  
  const apiResponse = await axios.get(`/article/${slug}`)

  if (apiResponse.status != 200)
    redirect("/not-found")
  
  const { content, createdAt, image, readingTime, title } = apiResponse.data as IArticle

// markdown.replace("`", "\`")
  return (
    <div className="flex flex-col max-w-3xl mx-auto py-20 font-mono px-4">
      <div className="relative ">
        <div className="relative flex flex-col items-center">
          <div className="absolute top-3 left-0.5 z-40">
            <CopyButton textToBeCopied={`danbueno.com/blog/${slug}`} text="Compartilhar página" className="text-accent-foreground! opacity-100! hover:bg-foreground/30!"/>
          </div>
          <Image src={image} className="w-full rounded" alt="" width={1080} height={720} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background via-transparent"></div>
          <h1 className="absolute -bottom-10 max-sm:text-2xl text-4xl text-zinc-50 font-serif italic font-bold pl-4 text-center max-w-xl">
            {title}
          </h1>
        </div>
      </div>
      <div className="font-mono mt-14 flex items-center justify-center p-4 gap-4 max-sm:px-0 max-sm:gap-1 max-sm:text-xs">
        <Calendar className="p-0.5" /> {createdAt} | <Clock className="p-0.5" /> {readingTime} minutos de leitura
      </div>
      <Article>{content}</Article>
    </div>
  )
}