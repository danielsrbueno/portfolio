import { ArticleCard } from "@/components/blog/article-card"
import { IArticle } from "@/constants/types"
import axios from "@/services/axios.service"
import { redirect } from "next/navigation"

export default async function BlogPage () {
  const apiResponse = await axios.get(`/article/`)
  const data = apiResponse.data as IArticle[]

  if (apiResponse.status != 200)
    redirect("/not-found")

  return (
    <div className="max-w-4xl min-h-dvh mx-auto pt-40 px-4">
      <div className="flex w-full h-full p-6 pb-24">
        <div className="w-full flex flex-col items-center justify-center">
          <h2 className="text-4xl font-black font-serif italic max-sm:px-4 sm:text-5xl sm:mt-0">Blog</h2>
          <p className="text-base text-secondary-foreground/30 font-mono tracking-tighter font-bold sm:text-lg">Explore my thoughts</p>
        </div>
      </div>
      <div></div>
      <div className="grid max-md:grid-cols-1 grid-cols-2 gap-6">
        {
          data.map(article => (
            <ArticleCard 
              key={article.slug}
              slug={article.slug}
              title={article.title}
              subtitle={article.subtitle}
              image={article.image}
              tags={article.tags}
              readingTime={article.readingTime}
              createdAt={article.createdAt} 
              content={""}            
            />
          ))
        }
      </div>
    </div>
  )
}