import { IArticle } from "@/constants/types";
import { cn } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnchorHTMLAttributes } from "react";

export function ArticleCard ({
  createdAt,
  image,
  readingTime,
  slug,
  subtitle,
  tags,
  title,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  content,
  className,
  ...props
}: IArticle & AnchorHTMLAttributes<HTMLAnchorElement>) {

  return (
    <Link className={cn(className, "border border-border hover:border-foreground/30 flex flex-col items-center p-4 rounded-lg hover:scale-102 group duration-150 transition-all ease-in text-foreground/80 hover:text-foreground")} {...props} href={`/blog/${slug}`}>
      <div className="relative items-center w-full h-48 md:h-60">
        <Image 
          src={image}
          alt={`${title} image`} 
          className="rounded group-hover:saturate-150 duration-150 transition-all ease-in object-cover object-center"
          fill
        />
        <h2 className="inset-0 absolute text-center font-serif italic font-bold text-xl w-full h-full bg-background/40 flex items-center justify-center text-foreground max-w-">{title}</h2>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1 py-2">
        {tags.map((tag) => (
          <span className="flex items-center bg-secondary/50 shadow px-1.5 py-1 rounded-md border border-secondary hover:border-primary/50 hover:scale-103 transition-all" key={tag}>
            <p className="text-foreground/90 font-mono font-semibold tracking-tighter text-xs">{tag}</p>
          </span>
        ))}
      </div>
      <p className="font-mono px-4 pt-1 text-sm">{subtitle}</p>
      <div className="font-mono flex items-center justify-center gap-1.5 text-xs mt-3">
        <Calendar className="p-1" /> {createdAt} | <Clock className="p-1" /> {readingTime} min
      </div>
    </Link>
  )
} 