# News fetch script

This script fetches top headlines for a given date from NewsAPI.org and writes a markdown file into `public/data/news/YYYY-MM-DD.md` with 25 highlights. Each highlight is a single line with the format:

- Title | Description | https://source-link

Usage:

```bash
# fetch today's news
NEWSAPI_KEY=xxx node scripts/fetch-news.js
# fetch a specific date
NEWSAPI_KEY=xxx node scripts/fetch-news.js 2025-11-14
```

To automatically commit the generated file to the repository add these environment variables:

- `GITHUB_TOKEN` - a PAT with repo scope
- `GITHUB_OWNER` - repo owner (defaults to time63501-cyber)
- `GITHUB_REPO` - repo name (defaults to CoreVerse)
- `GITHUB_BRANCH` - branch name (defaults to main)

Example commit invocation:

```bash
NEWSAPI_KEY=xxx GITHUB_TOKEN=ghp_xxx node scripts/fetch-news.js 2025-11-14
```

Security note: keep your `GITHUB_TOKEN` and `NEWSAPI_KEY` secret.
