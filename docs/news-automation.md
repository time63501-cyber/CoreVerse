# News Automation

This project includes two ways to automate daily news highlights (25 items):

1) Node script (scripts/fetch-news.js) — quick local or CI run using NewsAPI.org
2) n8n workflow — a no-code/low-code automation flow you can host on n8n Cloud/Server

Both approaches write a file to `public/data/news/YYYY-MM-DD.md` formatted like:

- Title | Brief description | https://source-link.example

Notes on accuracy and SEO:
- The script fetches headlines from NewsAPI (or alternative suppliers) and writes short, SEO-friendly descriptions and links back to the source; the file is then served by the site so each highlight is a pointer to the source article.
- For best SEO, keep descriptions 20–35 words and include a meaningful summary and active language; the automation trims long descriptions to 300 characters.
- The script can commit the generated file into the repository automatically (see `scripts/fetch-news.js`) using a GitHub PAT or the built-in `GITHUB_TOKEN` in a GitHub Action. Use the scheduled workflow `.github/workflows/fetch-news.yml` to run it nightly.

How to run locally:

```bash
# downloads top headlines for today and writes file public/data/news/$(date -I).md
NEWSAPI_KEY=your_newsapi_key node scripts/fetch-news.js
# fetch a specific date
NEWSAPI_KEY=your_newsapi_key node scripts/fetch-news.js 2025-11-14

# To commit and push (use carefully):
NEWSAPI_KEY=your_newsapi_key GITHUB_TOKEN=ghp_... GITHUB_OWNER=yourUser GITHUB_REPO=CoreVerse node scripts/fetch-news.js 2025-11-14
```

GitHub Actions:
- The scheduled workflow `.github/workflows/fetch-news.yml` will run daily. Configure `secrets.NEWSAPI_KEY`.
- The action uses `GITHUB_TOKEN` to commit; ensure the repository settings let Actions create pushes.

If you prefer direct scraping from RSS feeds or sites (to circumvent API limits), adapt `scripts/fetch-news.js` to fetch RSS and map titles/links to markdown lines.
