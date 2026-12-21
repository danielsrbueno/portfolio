
import { ImageResponse } from 'next/og'
import { IPageProps } from '@/app/blog/[slug]/page'
import axios from "@/services/axios.service"
import { IArticle } from '@/constants/types';
import { notFound } from "next/navigation";
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const size = {
  width: 1200,
  height: 630,
}

const notoSerif = await readFile(
  join(process.cwd(), 'src/assets/NotoSerif-MediumItalic.ttf')
)

export const contentType = 'image/png'

export default async function Image ({ params }: IPageProps) {
  const { slug } = await params
  const apiResponse = await axios.get(`/article/${encodeURIComponent(slug)}`)

  const article: IArticle = apiResponse.data

  if (!article?.title) notFound()

  return new ImageResponse(
    (
      <div
        style={{
          background: article.image ? `url('${article.image}')` : '#09090b',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p 
          style={{
            fontSize: 96,
            fontFamily: 'serif',
            fontStyle: 'italic',
            fontWeight: 700,
            color: "#fafafa",
            textAlign: "center",
          }}
        >{article.title}</p>
      </div>
    ), {
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: notoSerif,
          style: 'italic',
          weight: 600,
        },
      ],
    }
  )
}
