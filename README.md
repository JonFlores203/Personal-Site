# Jonathan Flores · Personal site

## Publish once, then update by pushing

1. Open [Settings → Pages](https://github.com/JonFlores203/Personal-Site/settings/pages) and choose **GitHub Actions** under **Build and deployment → Source**.
2. Review the personal details and photos before sharing. Everything in `public/` is included in the build, including original photos.
3. Commit and push the site and `.github/workflows/pages.yml` to `master`. Check **Actions → Publish personal site** for the deployment link. If you pushed before enabling Pages, select **Run workflow** on master.

The expected address is https://jonflores203.github.io/Personal-Site/. Every subsequent push to master runs the tests, builds the site and publishes `dist/`. Copy a journal or project URL directly from the address bar to share it. Hash routing keeps refreshes on the static site.

## Update your archive

Edit these files in GitHub or locally. Keep each photo filename’s capitalization exact.

- `src/data/links.js` holds your introduction, location and contact details. To show a résumé, add `public/resume.pdf` and set `resumeUrl` to `"./resume.pdf"`.
- `src/data/story.js` holds your story, one paragraph per line.
- `src/data/blogs.js` holds journal posts. Copy an entry to the top and change the title, description, body and unique path such as `/blogs/second`. The entry creates its own page.
- `src/data/projects.js` holds project cards. Include both a unique `/projects/...` pagelink and a body for a detail page, or omit both for a GitHub-only card.
- In `src/data/photo_section.js`, put the newest photo **first** to feature it. Each entry adds a thumbnail. Set `src` to the photo path as shown, `caption` to its title, `alt` to a visual description and optionally `note` to the story shown when opened. The portrait path lives in `src/data/photo_icons.js`.

## Local preview

With Node.js 22 and npm installed, run `npm ci` once, then `npm run dev`. Open the local URL printed by Vite. Run `npm test` and `npm run build` to check changes. Use `npm run preview` to view the production build.
