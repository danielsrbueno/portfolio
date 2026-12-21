
import { Article } from "@/components/blog/article-note";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import axios from "@/services/axios.service"
import { IArticle } from "@/constants/types"
import { notFound } from "next/navigation";
import CopyButton from "@/components/home/copy-button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import BackButton from "@/components/blog/back-button";
import { Metadata } from "next";

export interface IPageProps {
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async ({ params }: IPageProps): Promise<Metadata> => {
  const { slug } = await params
  const apiResponse = await axios.get(`/article/${encodeURIComponent(slug)}`)

  if(apiResponse.status != 200)
    notFound()

  const article: IArticle = apiResponse.data

  return {
    title: article.title,
    description: article.subtitle + " - " + article.tags.join(", "),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.subtitle,
      tags: article.tags,
      images: {
        url: article.image
      },
      publishedTime: article.createdAt
    }
  }
}

export async function generateStaticParams() {
  const apiResponse = await axios.get(`/article`)
  const articles = apiResponse.data as IArticle[]

  if (!articles) return []

  return articles.map((article) => ({ slug: article.slug }))
}

export default async function ArticlePage({ params }: IPageProps) {
  const { slug } = await params

  const apiResponse = await axios.get(`/article/${encodeURIComponent(slug)}`)

  const article = apiResponse.data as IArticle

  if (!article?.title) notFound()

  return (
    <AnimatedContent className="flex flex-col max-w-3xl mx-auto py-20 font-mono px-4">
      <div className="relative ">
        <div className="relative flex flex-col items-center">
          <BackButton />
          <div className="absolute top-3 right-3 z-40">
            <CopyButton textToBeCopied={`danbueno.com/blog/${slug}`} text="Compartilhar página" className="text-zinc-100! opacity-100! hover:bg-foreground/20! hover:text-zinc-50!"/>
          </div>
          {article.image && (
            <Image src={article.image} className="w-full rounded" alt="" width={1080} height={720} />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background via-transparent"></div>
          <h1 className="absolute -bottom-10 max-sm:text-2xl text-4xl dark:text-zinc-50 font-serif italic font-bold text-center max-w-xl">
            {article?.title}
          </h1>
        </div>
      </div>
      <div className="font-mono mt-14 flex items-center justify-center p-4 gap-4 max-sm:px-0 max-sm:gap-1 max-sm:text-xs">
        <Calendar className="p-0.5" /> {article?.createdAt} | <Clock className="p-0.5" /> {article?.readingTime} minutos de leitura
      </div>
      <Article>{article?.content}</Article>
    </AnimatedContent>
  )
}
