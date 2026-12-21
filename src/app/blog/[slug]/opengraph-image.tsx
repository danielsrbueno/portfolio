import { ImageResponse } from 'next/og'
import { IPageProps } from '@/app/blog/[slug]/page'
import axios from "@/services/axios.service"
import { IArticle } from '@/constants/types';

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image ({ params }: IPageProps) {
  const { slug } = await params
  const apiResponse = await axios.get(`/article/${slug}`)

  const article: IArticle = apiResponse.data

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          fontFamily: 'monospace',
          background: `url('${article.image}')`,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {article.title}
      </div>
    )
  )
}