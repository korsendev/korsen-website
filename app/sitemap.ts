import type { MetadataRoute } from "next"
import { blogPosts } from "@/lib/blog-data"
import { SITE } from "@/lib/content/global"
import { SERVICIOS } from "@/lib/content/servicios"
import { LANDINGS } from "@/lib/content/posicionamiento"
import { SOLUCIONES } from "@/lib/content/soluciones"
import { TECNOLOGIAS } from "@/lib/content/tecnologias"

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/soluciones", "/servicios", "/proyectos", "/cobertura", "/productos", "/productos/bosqra", "/como-trabajamos", "/nosotros", "/que-es-maynode", "/como-elegir-empresa-de-desarrollo-de-software", "/diagnostico", "/contacto", "/blog", "/privacidad", "/terminos"]
  const landings = LANDINGS.map((l) => `/${l.slug}`)
  const dynamic = [
    ...SOLUCIONES.map((s) => `/soluciones/${s.slug}`),
    ...SERVICIOS.map((s) => `/servicios/${s.slug}`),
    ...TECNOLOGIAS.map((t) => `/tecnologias/${t.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
  ]
  /** Solo se declara fecha donde es real: la de publicación de cada artículo. */
  const posted = new Map(blogPosts.map((p) => [`/blog/${p.slug}`, new Date(p.isoDate)]))
  return [...fixed, ...landings, ...dynamic].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: posted.get(path),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/diagnostico" || path === "/contacto" || landings.includes(path) ? 0.9 : path.split("/").length > 2 ? 0.6 : 0.8,
  }))
}
