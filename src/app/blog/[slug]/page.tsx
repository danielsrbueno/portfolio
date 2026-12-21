
import { Article } from "@/components/blog/article-note";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import axios from "@/services/axios.service";
import { IArticle } from "@/constants/types";
import { notFound } from "next/navigation";
import CopyButton from "@/components/home/copy-button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import BackButton from "@/components/blog/back-button";
import { Metadata } from "next";

export interface IPageProps {
  params: Promise<{ slug: string }>;
}

async function getArticle(slug: string): Promise<IArticle> {
  try {
    const response = await axios.get(`/article/${encodeURIComponent(slug)}`);

    const article = response.data as IArticle;

    if (!article || !article.slug || !article.title) {
      notFound();
    }

    return article;
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error
    ) {
      throw error;
    }

    console.error(`[BLOG] Erro ao buscar artigo "${slug}":`, error);

    if (
      typeof error === "object" &&
      error !== null &&
      "response" in error &&
      (error as { response?: { status?: number } }).response?.status === 404
    ) {
      notFound();
    }

    throw error;
  }
}

export async function generateStaticParams() {
  try {
    const response = await axios.get("/article");
    const articles = response.data as IArticle[];

    if (!Array.isArray(articles)) {
      throw new Error("A API não retornou uma lista válida de artigos.");
    }

    return articles
      .filter((article) => article?.slug)
      .map((article) => ({
        slug: article.slug,
      }));
  } catch (error) {
    console.error("[BLOG] Erro ao gerar parâmetros estáticos:", error);
    throw error;
  }
}

export async function generateMetadata({
  params,
}: IPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  const tags = Array.isArray(article.tags)
    ? article.tags.join(", ")
    : "";

  return {
    title: article.title,
    description: [article.subtitle, tags]
      .filter(Boolean)
      .join(" - "),
    openGraph: {
      title: article.title,
      description: article.subtitle,
      type: "article",
      images: [
        {
          url: `/blog/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: IPageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  return (
    <AnimatedContent className="flex flex-col max-w-3xl mx-auto py-20 font-mono px-4">
      <div className="relative">
        <div className="relative flex flex-col items-center">
          <BackButton />

          <div className="absolute top-3 right-3 z-40">
            <CopyButton
              textToBeCopied={`https://danbueno.com/blog/${article.slug}`}
              text="Compartilhar página"
              className="text-zinc-100! opacity-100! hover:bg-foreground/20! hover:text-zinc-50!"
            />
          </div>

          {article.image && (
            <Image
              src={article.image}
              className="w-full rounded"
              alt={article.title}
              width={1080}
              height={720}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background via-transparent pointer-events-none" />

          <h1 className="absolute -bottom-10 max-sm:text-2xl text-4xl text-zinc-50 font-serif italic font-bold text-center max-w-xl">
            {article.title}
          </h1>
        </div>
      </div>

      <div className="font-mono mt-14 flex items-center justify-center p-4 gap-4 max-sm:px-0 max-sm:gap-1 max-sm:text-xs">
        <Calendar className="p-0.5" />
        {article.createdAt} |

        <Clock className="p-0.5" />
        {article.readingTime} minutos de leitura
      </div>

      <Article>{article.content}</Article>
    </AnimatedContent>
  );
}
