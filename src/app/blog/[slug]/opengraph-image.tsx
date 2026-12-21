
import { ImageResponse } from 'next/og'
import { IPageProps } from '@/app/blog/[slug]/page'
import axios from "@/services/axios.service"
import { IArticle } from '@/constants/types';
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
  let title = 'Daniel Bueno'

  try {
    const { slug } = await params
    const apiResponse = await axios.get(`/article/${encodeURIComponent(slug)}`)
    const article: IArticle = apiResponse.data

    if (article?.title)
      title = article.title
  } catch {
    title = 'Daniel Bueno'
  }

  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(160deg, #09090b 0%, #18181b 60%, #27272a 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px',
        }}
      >
        <p 
          style={{
            fontSize: 96,
            color: "#fafafa",
            textAlign: "center",
            fontFamily: 'Noto Serif Medium',
          }}
        >{title}</p>
      </div>
    ), {
      ...size,
      fonts: [
        {
          name: 'Noto Serif Medium',
          data: notoSerif,
          style: 'italic',
          weight: 500,
        },
      ],
    }
  )
}
