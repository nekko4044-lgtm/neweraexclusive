import enWinterPosts from './blog-en-winter.json'
import { enPosts } from './blog-en'
import ruWinterPosts from './blog-ru-winter.json'
import { ruPosts } from './blog-ru'
import arWinterPosts from './blog-ar-winter.json'
import { arPosts } from './blog-ar'

export interface BlogPost {
  slug: string
  locale: string
  title: string
  seoTitle?: string
  excerpt: string
  date: string        // ISO: "2026-06-28"
  readTime: number
  category: string
  content: string     // HTML
}

export const blogPosts: BlogPost[] = [
  ...enPosts, ...ruPosts, ...arPosts,
  ...enWinterPosts, ...ruWinterPosts, ...arWinterPosts,
].filter(post => new Date(post.date).getTime() <= Date.now())

export function getPostsByLocale(locale: string): BlogPost[] {
  return blogPosts
    .filter(p => p.locale === locale)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string, locale: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug && p.locale === locale)
}

export function getAllSlugs(): { slug: string; locale: string }[] {
  return blogPosts.map(p => ({ slug: p.slug, locale: p.locale }))
}
