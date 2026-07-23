export interface IArticle {
  slug: string,
  title: string,
  subtitle: string,
  image: string,
  tags: string[],
  readingTime: number,
  content: string,
  createdAt: string
}