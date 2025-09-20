import slug from 'slug'
import dotenv from 'dotenv'
dotenv.config()

const baseUrl = process.env.FRONTEND_URL

export async function generateSitemap() {
    // fetch all blog posts
  const postsRequest = await fetch(`${process.env.VITE_BACKEND_URL}/posts`)
  const posts = await postsRequest.json()
  
  //returning a string containing XML for sitemap
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    // Static pages first    
<url>
        <loc>${baseUrl}</loc>
    </url>
    <url>
        <loc>${baseUrl}/signup</loc>
    </url>
    <url>
        <loc>${baseUrl}/login</loc>
    </url>
    // Dynamically creating a url entry for each post
    ${posts
      .map(
        (post) => `
    <url>
        <loc>${baseUrl}/posts/${post._id}/${slug(post.title)}</loc>
        <lastmod>${post.updatedAt ?? post.createdAt}</lastmod>
    </url>`,
      )
      .join('')}
</urlset>`
}
