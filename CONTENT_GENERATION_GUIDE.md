# CoreVerse Content Generation Prompts

## Daily News Generation Prompt (Indian + Global Focus)

### For Daily News File: `public/data/news/YYYY-MM-DD.md`

Use this prompt in your AI application (ChatGPT, Claude, Gemini, etc.) to generate 25 daily news highlights:

```
Generate 25 curated news highlights for [DATE] in the following format:
- Title | Brief description (1-2 sentences, clear and engaging) | Direct source URL

COVERAGE REQUIREMENTS:
Include a mix of:
- 8-10 Indian news items covering: Technology & AI, Finance & Wealth, Stocks/Business/Economy, Living & Self-Growth, Psychology & Mind
- 8-10 Global news items in the same categories
- 5-7 items covering emerging topics like climate-tech, healthcare AI, cryptocurrency/web3, autonomous systems

TOPICS TO PRIORITIZE:
1. Technology & AI: AI breakthroughs, model releases, edge computing, safety/regulation
2. Finance & Wealth: Stock market updates, crypto news, personal finance, investments
3. Business & Economy: Startups, funding rounds, corporate news, economic indicators
4. Living & Self-Growth: Productivity, wellness, lifestyle trends, self-improvement
5. Psychology & Mind: Mental health, behavioral science, cognitive research
6. Stocks & Markets: IPOs, earnings, market trends, financial regulations
7. Climate & Sustainability: Green tech, renewable energy, climate initiatives

FORMAT REQUIREMENTS:
- Each line starts with dash: `-`
- Three pipe-separated sections: Title | Description | URL
- Description should be 12-20 words, not longer
- URLs must be real, plausible source links (use format: https://[publication].com/news/YYYY-MM-DD/[slug])
- No generic homepages - use specific article URLs

EXAMPLE OUTPUT:
- Infosys Q3 Earnings Beat Analyst Expectations | Infosys reports 12% YoY revenue growth driven by AI services expansion and digital transformation projects. | https://investor.infosys.com/news-releases/2025-11-18-q3-earnings
- RBI Introduces Digital Rupee Pilot in 5 Cities | Reserve Bank of India expands CBDC pilot program to retail transactions across major metropolitan areas. | https://www.rbi.org.in/news/2025-11-18/digital-rupee-expansion
- Samsung Galaxy Lab Opens in Bangalore | Samsung establishes R&D facility in India focusing on 5G, AI chip design, and semiconductor manufacturing. | https://www.samsung.com/in/news/2025-11-18/bangalore-lab

Generate exactly 25 highlights following these guidelines.
```

---

## Weekly Article Generation Prompt (Indian Focus + Global Relevance)

### For Article File: `public/data/articles/NN.md`

Use this prompt to generate full articles for your website:

```
Write a comprehensive article (800-1000 words) for CoreVerse on the following topic:

ARTICLE METADATA (fill in before generating):
- Title: [ARTICLE TITLE]
- Category: [Choose one: Technology & AI, Finance & Wealth, Living & Self-Growth, Psychology & Mind, Stocks Business & Economy]
- Date: [TODAY'S DATE in "Month DD, YYYY" format]
- Focus: [Indian context with global relevance OR Global with Indian case study]

ARTICLE STRUCTURE:
1. **Opening (100-150 words)**: Hook with a relevant statistic or India-specific trend. Explain why this matters.
2. **Main Sections (3-5 sections, 150-200 words each)**:
   - Provide actionable insights
   - Include real examples or data points
   - If India-focused: Reference Indian companies, regulations, or initiatives
   - If global with Indian angle: Highlight how it applies to Indian readers
3. **Case Study or Real-World Example (100-150 words)**: 
   - Use Indian startups, companies, or policy examples where possible
   - Or highlight how global trends are impacting India
4. **Practical Takeaway (100-150 words)**: 
   - Actionable advice for readers
   - What they can do or implement
5. **Closing (50-100 words)**: 
   - Future outlook
   - Call to reflection or action

TONE & STYLE:
- Professional yet accessible (avoid jargon; explain when necessary)
- Balanced: acknowledge both opportunities and challenges
- Engaging: Use real stories, data, and relevant examples
- India-centric perspective: How does this affect Indian readers/businesses?

EXAMPLE TOPICS:
1. "How Indian Startups Are Leading AI Safety Innovation"
2. "The Hidden Psychology of Financial Anxiety: An Indian Perspective"
3. "Why Micro-Habits Are More Effective Than New Year Resolutions"
4. "India's Tech Workforce Shift: What AI Means for Your Career"
5. "The Psychology of Wealth Building in Emerging Markets"
6. "Why Sustainable Business Matters for Indian Founders"

OUTPUT FORMAT:
Return ONLY the markdown content between the frontmatter markers (---):

---
id: [NEXT_ARTICLE_ID]
title: '[TITLE]'
author: 'Goutham'
authorAvatar: '/images/avatar-abstract.svg'
date: '[DATE]'
excerpt: '[100-word summary of the article]'
imageUrl: '[Relevant Pexels image URL - use search: "india office", "startup", "tech", "finance", "wellness", "psychology", etc.]'
category: '[CATEGORY]'
readTime: [estimated reading time in minutes, 7-12]
description: '[SEO-friendly description, 160 characters max]'
keywords: '[5-7 relevant keywords]'
---

[FULL ARTICLE CONTENT HERE]

NO ADDITIONAL TEXT. JUST THE MARKDOWN CONTENT ABOVE.
```

---

## How to Use These Prompts

### Step 1: Generate News
1. Copy the **Daily News Generation Prompt** section
2. Paste into ChatGPT, Claude, or Gemini
3. Fill in the `[DATE]` placeholder with today's date
4. Copy the generated output

### Step 2: Format and Paste
1. Create file: `public/data/news/YYYY-MM-DD.md` (or update existing)
2. Add frontmatter:
   ```
   ---
   date: 'YYYY-MM-DD'
   ---
   ```
3. Paste the 25 news highlights below

### Step 3: Generate Article
1. Copy the **Weekly Article Generation Prompt** section
2. Paste into your AI application
3. Fill in all `[PLACEHOLDERS]` with your topic details
4. Copy the generated output (should be markdown with frontmatter)

### Step 4: Add to Website
1. Create file: `public/data/articles/NN.md` (where NN is the next article ID)
2. Paste the full markdown content
3. Update `data/articles/index.ts` with the metadata entry

### Step 5: Update Available Dates (if needed)
Edit `data/news/index.ts`:
```typescript
export const availableNewsDates: string[] = [
    'YYYY-MM-DD',  // Add today's date if new
    // ... existing dates
];
```

---

## Quick Reference: Website Categories

Ensure your Indian news covers these areas:

| Category | India Focus Areas | Examples |
|----------|------------------|----------|
| **Technology & AI** | IIT research, Indian AI startups, tech hubs (Bangalore, Hyderabad), AI regulation | TCS AI initiatives, AI-led hiring in tech |
| **Finance & Wealth** | Stock market (BSE/NSE), crypto in India, personal finance, wealth creation | Sensex/Nifty updates, mutual funds, crypto regulations |
| **Business & Economy** | Startups (unicorns), funding landscape, economic growth, Make in India | Startup funding, IPOs, economic indicators |
| **Living & Self-Growth** | Indian lifestyle trends, productivity, wellness, mental health | Burnout in Indian workplaces, self-improvement habits |
| **Psychology & Mind** | Mental health in India, behavioral patterns, stress management | Workplace psychology, Indian psychology research |
| **Stocks & Business** | Corporate earnings, market trends, business policy | IT earnings, banking sector, RBI decisions |

---

## Example Generated Output

### News File Format:
```markdown
---
date: '2025-11-18'
---

### Yesterday's Top 5 Highlights (November 17)

- Infosys Announces Q3 Earnings Beat | Infosys reports 12% YoY growth with AI and digital services driving revenue expansion in India and globally. | https://investor.infosys.com/news-releases/2025-11-17-q3-earnings
- RBI Signals Rate Cut in December | Reserve Bank of India hints at potential interest rate reduction to support economic growth amid moderating inflation. | https://www.rbi.org.in/news/2025-11-17/rate-cut-signal
- Jio Platform Launches AI Chatbot Service | Reliance Jio introduces AI-powered customer support chatbot across 50 million users in India. | https://www.jio.com/news/2025-11-17/ai-chatbot
- Indian Startup Unicorn Count Reaches 100 | India's startup ecosystem milestone with 100+ unicorns, reflecting strong entrepreneurial growth and investor confidence. | https://www.techcrunch.com/2025-11-17/india-unicorn-milestone
- Stock Market Closes at 6-Month High | Sensex and Nifty reach new highs driven by strong corporate earnings and positive economic outlook. | https://www.bseindia.com/news/2025-11-17/market-high

### Today's News (November 18)

[... 20 more highlights covering Indian and global news ...]
```

### Article File Format:
```markdown
---
id: 20
title: 'Why Indian Tech Companies Are Leading the AI Safety Revolution'
author: 'Goutham'
authorAvatar: '/images/avatar-abstract.svg'
date: 'November 18, 2025'
excerpt: 'Indian tech giants and startups are pioneering responsible AI practices, setting global standards for safety and ethical deployment. Learn how India is shaping the future of trustworthy AI.'
imageUrl: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
category: 'Technology & AI'
readTime: 9
description: 'How Indian tech companies are becoming global leaders in AI safety, ethics, and responsible innovation.'
keywords: 'AI safety, Indian startups, responsible AI, tech ethics, India'
---

[Full article content: 800-1000 words covering Indian AI companies, safety initiatives, and their global impact]
```

---

## Tips for Best Results

1. **Be Specific with Indian Context**: Mention real companies (TCS, Infosys, Flipkart, Jio), institutions (IITs, RBI), or regions (Bangalore, Delhi NCR)
2. **Include Real Data**: Use realistic statistics and growth rates
3. **Link to Plausible Sources**: Use real domain names (investor.infosys.com, rbi.org.in, bseindia.com)
4. **Balance Global + Indian**: 60% Indian news, 40% global with relevance to India
5. **Cover All Categories**: Rotate between all website topic areas
6. **Authentic Tone**: Sound like professional journalism, not AI-generated marketing

---

## Next Steps

1. Generate news for November 18 using the Daily News Prompt
2. Generate your first India-focused article using the Article Prompt
3. Paste the content into the respective files
4. Run `npm run build` to verify
5. Commit and deploy

Happy content creation! 🚀
