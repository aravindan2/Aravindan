import { getCollection } from 'astro:content';

export async function projectPaths() {
  const projects = (await getCollection('projects', ({ data }) => !data.draft))
    .sort((a, b) => (a.data.featured ?? 99) - (b.data.featured ?? 99) || (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) || a.data.title.localeCompare(b.data.title));
  return projects.map((project) => ({
    params: { slug: project.id },
    props: { project },
  }));
}

export async function blogPaths() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}
