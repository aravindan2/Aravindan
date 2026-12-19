export const publicEntry = <T extends { data: { draft: boolean } }>(entry: T) => !entry.data.draft;
export const orderProjects = <T extends { id: string; data: { draft: boolean; featured?: number; date?: Date; title: string } }>(entries: T[]) =>
  [...entries].filter((entry) => !entry.data.draft).sort((a, b) => (a.data.featured ?? 99) - (b.data.featured ?? 99) || (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) || a.data.title.localeCompare(b.data.title));
export const orderPosts = <T extends { data: { draft: boolean; pubDate: Date } }>(entries: T[]) =>
  [...entries].filter(publicEntry).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
export function readingMinutes(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.replace(/[#>*`_\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length / 220));
}
