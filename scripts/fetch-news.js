#!/usr/bin/env node
// Simple CLI to fetch news from NewsAPI and write to public/data/news/YYYY-MM-DD.md
// Requires: NEWSAPI_KEY environment variable
// Optionally commit via GitHub API if GITHUB_TOKEN, GITHUB_OWNER and GITHUB_REPO are set

import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const dateArg = args[0] || new Date().toISOString().slice(0, 10);
const NEWSAPI_KEY = process.env.NEWSAPI_KEY;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_OWNER = process.env.GITHUB_OWNER || 'time63501-cyber';
const GITHUB_REPO = process.env.GITHUB_REPO || 'CoreVerse';
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';

if (!NEWSAPI_KEY) {
  console.error('Please set NEWSAPI_KEY environment variable (or use n8n).');
  process.exit(2);
}

const topHeadlinesUrl = `https://newsapi.org/v2/top-headlines?language=en&pageSize=100&from=${dateArg}&to=${dateArg}`;

(async function () {
  try {
    const res = await fetch(topHeadlinesUrl, {
      headers: { 'X-Api-Key': NEWSAPI_KEY }
    });
    if (!res.ok) throw new Error(`NewsAPI error: ${res.status}`);
    const json = await res.json();
    const articles = json.articles || [];

    const highlights = articles.slice(0, 25).map(a => {
      const title = (a.title || '').replace(/\n/g, ' ').trim();
      const description = (a.description || a.content || '').replace(/\n/g, ' ').trim();
      // Use the actual article URL from the news source (a.url from NewsAPI)
      const url = a.url || '';
      const safeDescription = description.length > 300 ? (description.slice(0, 297) + '...') : description;
      return `- ${title} | ${safeDescription} | ${url}`;
    }).join('\n');

    const md = `---\ndate: '${dateArg}'\n---\n\n${highlights}`;

    const filePath = path.join(process.cwd(), 'public', 'data', 'news', `${dateArg}.md`);
    fs.writeFileSync(filePath, md);
    console.log('Wrote', filePath);

    // Optionally commit via GitHub API
    if (GITHUB_TOKEN) {
      const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/public/data/news/${dateArg}.md`;
      const putBody = {
        message: `Add news ${dateArg}`,
        content: Buffer.from(md).toString('base64'),
        branch: GITHUB_BRANCH
      };
      const commitResp = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json'
        },
        body: JSON.stringify(putBody)
      });
      if (!commitResp.ok) {
        const errText = await commitResp.text();
        throw new Error(`GitHub commit error: ${commitResp.status} ${errText}`);
      }
      console.log('Committed to GitHub');
    }

  } catch (err) {
    console.error('Failed to fetch or save news', err);
    process.exit(1);
  }
})();
