import type { NewsDay, NewsHighlight } from '../../types';

// We list the available dates here, newest first. To add new news, create a .md file and add its name here.
export const availableNewsDates: string[] = ['2023-11-12', '2023-11-11', '2023-11-10'];

const calculateReadTime = (text: string): number => {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / wordsPerMinute);
    return Math.max(1, time); // Ensure a minimum of 1 minute
};

// A simple parser for our news markdown format
const parseNewsMarkdown = (markdown: string): NewsDay | null => {
    try {
        const frontmatterMatch = markdown.match(/---\s*\n(.*?)\n---/s);
        if (!frontmatterMatch) return null;

        const frontmatter = frontmatterMatch[1];
        const dateMatch = frontmatter.match(/date:\s*'(.*?)'/);
        if (!dateMatch) return null;
        
        const date = dateMatch[1];
        const content = markdown.substring(frontmatterMatch[0].length).trim();
        
        const highlights: NewsHighlight[] = content.split('\n---\n').map(part => {
            const trimmedPart = part.trim();
            if (!trimmedPart) return null;

            const titleMatch = trimmedPart.match(/^###\s*(.*)/);
            const linkMatch = trimmedPart.match(/\[(.*?)\]\((.*?)\)$/m);
            
            const description = trimmedPart
                .replace(/^###\s*(.*)\r?\n/, '') // Remove title line
                .replace(/\[(.*?)\]\((.*?)\)$/, '') // Remove link line
                .trim();

            if (titleMatch && linkMatch && description) {
                const textForReading = `${titleMatch[1].trim()} ${description}`;
                return {
                    title: titleMatch[1].trim(),
                    description: description,
                    linkText: linkMatch[1].trim(),
                    link: linkMatch[2].trim(),
                    readTime: calculateReadTime(textForReading),
                };
            }
            return null;
        }).filter((h): h is NewsHighlight => h !== null);

        if (highlights.length === 0 && content.length > 0) return null;

        return { date, highlights };
    } catch (e) {
        console.error("Error parsing news markdown:", e);
        return null;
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