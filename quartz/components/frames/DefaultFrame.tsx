import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import { FullSlug, simplifySlug, slugTag } from "../../util/path"
import { siteBasePath } from "../../util/basePath"
import { realDate } from "../../util/dates"
const Header = HeaderConstructor()
type Writing = { slug: FullSlug; title: string; description: string; tags: string[]; date?: Date; links: string[] }
function writings(componentData: PageFrameProps["componentData"]): Writing[] {
  return componentData.allFiles.flatMap(file => {
    const slug = file.slug as FullSlug | undefined
    const fm = (file.frontmatter ?? {}) as Record<string, unknown>
    if (!slug || slug === "index" || slug.endsWith("/index") || slug.startsWith("tags/") || !String(file.relativePath ?? "").toLowerCase().endsWith(".md") || file.unlisted === true || file.encrypted === true || fm.password || fm.publish === false) return []
    const title = String(fm.title ?? slug.split("/").at(-1) ?? "")
    if (!title) return []
    const raw = typeof fm.description === "string" ? fm.description : typeof file.text === "string" ? file.text : typeof file.description === "string" ? file.description : ""
    const clean = raw.replace(/\s+/g, " ").trim()
    return [{slug,title,description:clean.length > 190 ? clean.slice(0,187).replace(/\s+\S*$/, "")+"…" : clean,
      tags:Array.isArray(fm.tags)?fm.tags.filter((x):x is string=>typeof x==="string"):[],
      date:realDate(file,"published")??realDate(file,"modified")??realDate(file,"created"),
      links:Array.isArray(file.links)?file.links.map(String):[]}]
  }).sort((a,b)=>(b.date?.getTime()??0)-(a.date?.getTime()??0)||a.title.localeCompare(b.title))
}
function dateLabel(date?:Date){return date ? new Intl.DateTimeFormat("en",{year:"numeric",month:"short",timeZone:"UTC"}).format(date) : "Undated"}
function GardenHome({entries,base}:{entries:Writing[];base:string}){
 const latest=entries[0],topics=[...new Set(entries.flatMap(n=>n.tags))].sort((a,b)=>a.localeCompare(b))
 const noteLink=(note:Writing)=>base+"/"+encodeURI(simplifySlug(note.slug))
 return <div class="garden-index">
 {latest&&<section class="garden-section garden-latest" aria-labelledby="latest"><h2 class="section-label" id="latest">Latest note</h2><div class="latest-entry"><div class="entry-date"><time dateTime={latest.date?.toISOString()}>{dateLabel(latest.date)}</time></div><h3><a href={noteLink(latest)}>{latest.title}<span aria-hidden="true"> ↗</span></a></h3>{latest.description&&<p>{latest.description}</p>}<a class="read-link" href={noteLink(latest)}>Read the note <span aria-hidden="true">→</span></a></div></section>}
 <section class="garden-section" aria-labelledby="topics"><h2 class="section-label" id="topics">Topics</h2>{topics.length?<nav class="topic-list" aria-label="Browse topics">{topics.map(tag=><a href={base+"/tags/"+encodeURI(slugTag(tag))}>{tag}</a>)}</nav>:<p class="garden-empty">Add tags to Markdown notes to create topics here.</p>}</section>
 <section class="garden-section garden-writing" aria-labelledby="writing"><div class="section-heading"><h2 class="section-label" id="writing">Writing</h2><span>{entries.length} {entries.length===1?"note":"notes"}</span></div>{entries.length?<ul class="writing-index">{entries.map(note=><li><time dateTime={note.date?.toISOString()}>{dateLabel(note.date)}</time><a href={noteLink(note)}>{note.title}</a></li>)}</ul>:<p class="garden-empty">No public notes yet. Add a Markdown file to the content directory.</p>}</section></div>
}
export const DefaultFrame: PageFrame={
 name:"default",slots:["header","beforeBody","left","right","afterBody","footer"],
 render({componentData,header,beforeBody,pageBody:Content,afterBody,left,right,footer}:PageFrameProps){
  const base=siteBasePath(componentData.ctx.argv,componentData.cfg.baseUrl)
  const slug=(componentData.fileData.slug??"index") as FullSlug
  const isHome=slug==="index",entries=writings(componentData),current=simplifySlug(slug)
  const currentLinks=Array.isArray(componentData.fileData.links)?componentData.fileData.links.map(String):[]
  const related=entries.filter(note=>note.slug!==slug&&(currentLinks.includes(simplifySlug(note.slug))||note.links.includes(current))).slice(0,6)
  return <div class="garden-shell">
    <header class="garden-masthead"><a class="garden-brand" href={base+"/"}>Snehasish Nayak<span>Digital garden</span></a>
      <nav class="garden-navigation" aria-label="Primary navigation"><a href={base+"/#writing"}>Writing</a><a href={base+"/#topics"}>Topics</a><a href="https://snehasishnayak.com/">About</a><a href="#explore">Explore</a></nav>
      <aside class="left sidebar editorial-tools" aria-label="Search and appearance">{left.map(BodyComponent=><BodyComponent {...componentData}/>)}</aside>
    </header>
    <main class={"center editorial-center"+(isHome?" garden-home":"")}>
      <div class="page-header"><Header {...componentData}>{header.map(HeaderComponent=><HeaderComponent {...componentData}/>)}</Header><div class="popover-hint">{beforeBody.map(BodyComponent=><BodyComponent {...componentData}/>)}</div></div>
      <Content {...componentData}/>
      {isHome?<GardenHome entries={entries} base={base}/>:related.length>0&&<section class="garden-section related-writing" aria-labelledby="related"><h2 class="section-label" id="related">Related notes</h2><ul>{related.map(note=><li><a href={base+"/"+encodeURI(simplifySlug(note.slug))}>{note.title}</a></li>)}</ul></section>}
      {!isHome&&<div class="page-footer">{afterBody.map(BodyComponent=><BodyComponent {...componentData}/>)}</div>}
      {right.length>0&&<details class="garden-explore" id="explore"><summary><span>Explore the garden</span><span class="explore-hint">Folders, connections and graph</span></summary><aside class="right sidebar editorial-discovery" aria-label="Garden discovery">{right.map(BodyComponent=><BodyComponent {...componentData}/>)}</aside></details>}
    </main>{footer.map(FooterComponent=><FooterComponent {...componentData}/>)}<script dangerouslySetInnerHTML={{__html:("(()=>{const version=VERSION;const base=document.body.dataset.basepath||\"\";function refreshLink(a){const raw=a.getAttribute(\"href\");if(!raw||raw.startsWith(\"#\")||a.hasAttribute(\"download\"))return;try{const u=new URL(raw,location.href);if(u.origin!==location.origin||!(u.pathname===base||u.pathname.startsWith(base+\"/\"))||/\\.(?:xml|pdf|png|jpe?g|gif|webp|svg|zip|json|mp[34]|css|js)$/i.test(u.pathname))return;u.searchParams.set(\"v\",version);a.setAttribute(\"href\",u.pathname+u.search+u.hash)}catch{}}document.querySelectorAll(\"a[href]\").forEach(refreshLink);function openGarden(){if(location.hash===\"#explore\")document.getElementById(\"explore\")?.setAttribute(\"open\",\"\")}document.addEventListener(\"click\",e=>{if(!(e.target instanceof Element))return;const a=e.target.closest(\"a[href]\");if(a)refreshLink(a);if(e.target.closest('.garden-navigation a[href=\"#explore\"]'))document.getElementById(\"explore\")?.setAttribute(\"open\",\"\")},true);window.addEventListener(\"hashchange\",openGarden);openGarden()})();").replace("VERSION",JSON.stringify((process.env.GITHUB_SHA??"editorial-final").slice(0,12)))}}/></div>
 }
}
