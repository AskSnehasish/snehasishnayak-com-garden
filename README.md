# Snehasish Nayak · Digital Garden

A Quartz 5 static digital garden, styled to match [snehasishnayak.com](https://snehasishnayak.com/). Read-only on the web; edit ordinary Markdown files with Obsidian.

## Publish your notes

1. Open the repository's `content/` folder as a dedicated **public publishing vault** in Obsidian. It is not your entire personal vault.
2. Edit `content/index.md` as your entry page. Add Markdown files and public attachments inside `content/`. Use Obsidian wikilinks, folders, tags and frontmatter.
3. Review changes before committing. **All committed text and attachments in this public GitHub repository are public, even if Quartz excludes them from the generated site.** Never commit private notes, reports, credentials or vault settings. Do not copy the full personal vault.
4. Commit and push to branch `v5`. GitHub Pages rebuilds and deploys the site.

Local preview: Node 24, `npm ci`, `npx quartz plugin install --from-config`, then `npx quartz build --serve`. See the [Quartz documentation](https://quartz.jzhao.xyz/) for Markdown and linked-note features.

Powered by [Quartz](https://github.com/jackyzha0/quartz), MIT license.
