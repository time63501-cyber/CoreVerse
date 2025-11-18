import type { NewsDay, NewsHighlight } from '../../types';

// We list the available dates here, newest first. To add new news, create a .md file and add its name here.
export const availableNewsDates: string[] = [
    '2025-11-18',
    '2025-11-17',
    '2025-11-16',
    '2025-11-15',
    '2025-11-14',
    '2023-11-12',
    '2023-11-11',
    '2023-11-10',
];

// No per-item read times for news highlights; we keep brief summaries only.

// A simple parser for our news markdown format
export function parseNewsMarkdown(markdown: string): NewsDay {
    const frontmatterMatch = /---\n([\s\S]*?)\n---/.exec(markdown);
    const body = markdown.replace(/---[\s\S]*?---/, '').trim();
    const meta: any = {};
    if (frontmatterMatch) {
        const fm = frontmatterMatch[1];
        fm.split('\n').forEach((line) => {
            const [key, ...rest] = line.split(':');
            // Trim surrounding quotes from frontmatter values (handles '2025-11-16' etc.)
            const raw = rest.join(':').trim();
            meta[key.trim()] = raw.replace(/^['\"]|['\"]$/g, '');
        });
    }

    const highlights: NewsHighlight[] = [];
    // Expect lines like: - title | description | link
    body.split('\n').forEach((line) => {
        const trimmed = line.replace(/^[-*]\s?/, '').trim();
        if (!trimmed) return;
        const parts = trimmed.split('|').map((p) => p.trim());
        if (parts.length >= 3) {
            const [title, description, link] = parts;
            const linkText = 'Read more';
            highlights.push({ title, description, link, linkText });
        }
    });

    return {
        date: meta.date || '',
        highlights,
    };
}

// Function to get a single day's news content by fetching and parsing markdown
export const getNewsByDate = async (date: string): Promise<NewsDay | undefined> => {
    try {
        if (availableNewsDates.includes(date)) {
            const response = await fetch(`/data/news/${date}.md`);
             if (!response.ok) {
                throw new Error(`Failed to fetch news: ${response.statusText}`);
            }
            const markdown = await response.text();
            return parseNewsMarkdown(markdown) ?? undefined;
        }
        return undefined;
    } catch (e) {
        console.error(`Could not load or parse news for date: ${date}`, e);
        return undefined;
    }
};

// A helper function to format the date string for display
export const formatNewsDate = (dateString: string): string => {
    if (!dateString || dateString.trim() === '') {
        return new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }
    try {
        const date = new Date(`${dateString}T12:00:00Z`); // Assume UTC to avoid timezone issues
        if (isNaN(date.getTime())) {
            return new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
        }
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    } catch (e) {
        return new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }
};