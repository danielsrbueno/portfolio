
import { ImageResponse } from "next/og";
import axios from "@/services/axios.service";
import { IArticle } from "@/constants/types";
import { notFound } from "next/navigation";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

interface IImageProps {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: IImageProps) {
  const { slug } = await params;

  let article: IArticle;

  try {
    const response = await axios.get(
      `/article/${encodeURIComponent(slug)}`
    );

    article = response.data as IArticle;

    if (!article?.title) {
      notFound();
    }
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error
    ) {
      throw error;
    }

    console.error(
      `[BLOG] Erro ao gerar Open Graph para "${slug}":`,
      error
    );

    throw error;
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "60px",
          backgroundColor: "#09090b",
          backgroundImage: article.image
            ? `url(${article.image})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            padding: "40px",
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            borderRadius: "24px",
          }}
        >
          <div
            style={{
              fontSize: 32,
              marginBottom: 30,
              color: "#a1a1aa",
            }}
          >
            DANIEL BUENO · BLOG
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {article.title}
          </div>

          {article.subtitle && (
            <div
              style={{
                fontSize: 26,
                marginTop: 30,
                color: "#d4d4d8",
                textAlign: "center",
              }}
            >
              {article.subtitle}
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
