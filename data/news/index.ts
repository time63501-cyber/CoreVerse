import type { NewsDay, NewsHighlight } from '../../types';

// We list the available dates here, newest first. To add new news, create a .md file and add its name here.
export const availableNewsDates: string[] = [
    '2023-11-10',
    '2023-11-11',
    '2023-11-12',
    '2025-11-14',
    '2025-11-15',
    '2025-11-16',
];

const calculateReadTime = (text: string): number => {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / wordsPerMinute);
    return Math.max(1, time); // Ensure a minimum of 1 minute
};

// A simple parser for our news markdown format
export function parseNewsMarkdown(markdown: string): NewsArticle {
    const frontmatterMatch = /---\n([\s\S]*?)\n---/.exec(markdown);
    const body = markdown.replace(/---[\s\S]*?---/, '').trim();
    const meta: any = {};
    if (frontmatterMatch) {
        const fm = frontmatterMatch[1];
        fm.split('\n').forEach((line) => {
            const [key, ...rest] = line.split(':');
            meta[key.trim()] = rest.join(':').trim();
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
};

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
    const date = new Date(`${dateString}T12:00:00Z`); // Assume UTC to avoid timezone issues
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};