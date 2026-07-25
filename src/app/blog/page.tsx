"use client"

import { ArticleCard } from "@/components/blog/article-card"
import AnimatedContent from "@/components/reactbits/AnimatedContent"
import { IArticle } from "@/constants/types"
import axios from "@/services/axios.service"
import { Separator } from "@radix-ui/react-separator"
import { Loader } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function BlogPage () {

  const [articles, setArticles] = useState<null | IArticle[]>(null)
  const [isLoading, setIsLoading] = useState(true)

  const router = useRouter()

  useEffect(() => {
    const fetchArticle = async () => {
      const apiResponse = await axios.get(`/article`)

      if (apiResponse.status != 200)
        router.push("/not-found")
      
      const articleData = apiResponse.data as IArticle[]

      if (!articleData) 
        router.push("/not-found")

      setArticles(articleData)
      setIsLoading(false)
    }

    fetchArticle()
  }, [router])

  return (
    !isLoading ? (
      <AnimatedContent className="max-w-4xl min-h-dvh mx-auto pt-40 px-4 pb-20 relative">
        <div className="flex w-full h-full p-6 pb-24">
          <div className="w-full flex flex-col items-center justify-center">
            <h2 className="text-4xl font-black font-serif italic max-sm:px-4 sm:text-5xl sm:mt-0">Blog</h2>
            <p className="text-base text-secondary-foreground/30 font-mono tracking-tighter font-bold sm:text-lg">Explore my thoughts</p>
          </div>
        </div>
        {
          articles && articles.length % 2 === 1 && (
            <div className="grid grid-cols-1 gap-6 pb-6">
              <AnimatedContent key={articles[0].slug} delay={0.1}>
                <ArticleCard 
                  slug={articles[0].slug}
                  title={articles[0].title}
                  subtitle={articles[0].subtitle}
                  image={articles[0].image}
                  tags={articles[0].tags}
                  readingTime={articles[0].readingTime}
                  createdAt={articles[0].createdAt} 
                  content={""} 
                  className=""           
                />
              </AnimatedContent>
              {
                articles && articles.length > 1 && 
                  <Separator className="bg-border h-px w-full"></Separator>
              }
            </div>
          )
        }
        <div className="grid max-md:grid-cols-1 grid-cols-2 gap-6">
          {
            articles?.map((article, i) => {
              if (articles.length % 2 === 1 && i === 0) return

              return (
                <AnimatedContent key={article.slug} delay={0.3 + 0.3 * i}>
                  <ArticleCard 
                    slug={article.slug}
                    title={article.title}
                    subtitle={article.subtitle}
                    image={article.image}
                    tags={article.tags}
                    readingTime={article.readingTime}
                    createdAt={article.createdAt} 
                    content={""}            
                  />
                </AnimatedContent>
              )
            })
          }
        </div>
      </AnimatedContent>
    ) : (
      <AnimatedContent className="w-dvw h-dvh flex items-center justify-center font-mono text-2xl gap-2">
        <span className="animate-spin"><Loader /></span> Carregando...
      </AnimatedContent>
    )
  )
}