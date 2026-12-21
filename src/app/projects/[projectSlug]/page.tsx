import ProjectSlug from "@/app/projects/[projectSlug]/projectSlug";
import { getProjectBySlug } from "@/data/projects";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: IPageProps): Promise<Metadata> => {
  const { projectSlug } = await params

  const project = getProjectBySlug(projectSlug)

  return {
    title: project?.title,
    description: project?.description + " - " + project?.tags.map(t => t.name).join(", ") || "",
    openGraph: {
      type: "website",
      title: project?.title,
      description: project?.description,
      images: {
        url: project.image
      }
    }
  }
}

export interface IPageProps {
  params: Promise<{ projectSlug: string }>;
}

export default async function ProjectPage({ params }: IPageProps) {
  const { projectSlug } = await params
  return <ProjectSlug slug={projectSlug} />
}