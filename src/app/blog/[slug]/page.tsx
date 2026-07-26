"use client"

import { Article } from "@/components/blog/article-note";
import { ArrowLeft, Calendar, Clock, Loader } from "lucide-react";
import Image from "next/image";
import axios from "@/services/axios.service"
import { IArticle } from "@/constants/types"
import { useRouter } from "next/navigation";
import CopyButton from "@/components/home/copy-button";
import { useEffect, useState } from "react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

export default function ArticlePage ({ params }: { params: Promise<{ slug: string }> }) {

  const [article, setArticle] = useState<null | IArticle>(null)
  const [isLoading, setIsLoading] = useState(true)

  const router = useRouter()

  const goBack = () => router.back()

  useEffect(() => {
    const fetchArticle = async () => {
      const { slug } = await params
      
      const apiResponse = await axios.get(`/article/${slug}`)

      if (apiResponse.status != 200)
        router.push("/not-found")
      
      const articleData = apiResponse.data as IArticle

      if (!articleData) 
        router.push("/not-found")

      setArticle(articleData)
      setIsLoading(false)
    }

    fetchArticle()
  }, [params, router])

  return (
      !isLoading ? (
        <AnimatedContent className="flex flex-col max-w-3xl mx-auto py-20 font-mono px-4">
          <div className="relative ">
            <div className="relative flex flex-col items-center">
              <div onClick={goBack} className="absolute top-4 left-4 z-40 text-zinc-200 hover:text-zinc-50 cursor-pointer transition-all">
                <ArrowLeft width={28} height={28} />
              </div>
              <div className="absolute top-3 right-3 z-40">
                <CopyButton textToBeCopied={`danbueno.com/blog/${article?.slug}`} text="Compartilhar página" className="text-zinc-100! opacity-100! hover:bg-foreground/20! hover:text-zinc-50!"/>
              </div>
              <Image src={article?.image || ""} className="w-full rounded" alt="" width={1080} height={720} />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background via-transparent"></div>
              <h1 className="absolute -bottom-10 max-sm:text-2xl text-4xl text-zinc-50 font-serif italic font-bold text-center max-w-xl">
                {article?.title}
              </h1>
            </div>
          </div>
          <div className="font-mono mt-14 flex items-center justify-center p-4 gap-4 max-sm:px-0 max-sm:gap-1 max-sm:text-xs">
            <Calendar className="p-0.5" /> {article?.createdAt} | <Clock className="p-0.5" /> {article?.readingTime} minutos de leitura
          </div>
          <Article>{article?.content}</Article>
        </AnimatedContent>
      ) : (
        <AnimatedContent className="w-dvw h-dvh flex items-center justify-center font-mono text-2xl gap-2">
          <span className="animate-spin "><Loader /></span> Carregando...
        </AnimatedContent>
      )
    
  )
}