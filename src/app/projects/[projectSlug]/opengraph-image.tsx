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

  if (!project || !project.image)
    return

  return new ImageResponse(
    (
      <div
        style={{
          background: `url('${project.image}')`,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      ></div>
    )
  )
}