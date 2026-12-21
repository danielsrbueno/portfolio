import { ImageResponse } from 'next/og'
import { IPageProps } from '@/app/projects/[projectSlug]/page'
import { getProjectBySlug, IProject } from '@/data/projects'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image ({ params }: IPageProps) {
  const { projectSlug } = await params
  const project: IProject = getProjectBySlug(projectSlug)
  const title = project?.title ?? 'Projeto | Daniel Bueno'

  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(140deg, #0f172a 0%, #1e293b 100%)',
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
            fontSize: 80,
            color: '#f8fafc',
            textAlign: 'center',
            fontStyle: 'italic',
          }}
        >
          {title}
        </p>
      </div>
    ),
    size
  )
}
