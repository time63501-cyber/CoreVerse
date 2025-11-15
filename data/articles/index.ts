import type { Post, PostPreview } from '../../types';

// Statically define the post previews for list pages.
// This avoids needing to fetch and parse all markdown files just for the list view.
// The full content is fetched only on the detail page.
export const posts: PostPreview[] = [
  {
    id: 1,
    title: 'Financial Calm: 3 Steps to Stop Worrying About Money',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'November 05, 2023',
    excerpt: 'Money anxiety isn’t about how much you earn — it’s about how much control you feel. Studies show 73% of adults experience financial stress monthly. The solution isn’t just more income; it’s clarity and structure.',
    imageUrl: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Finance & Wealth',
    readTime: 5,
  },
  {
    id: 2,
    title: 'How AI Can Make You Mentally Healthier (Not Lazier)',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'November 02, 2023',
    excerpt: 'AI isn’t just for coding or data — it can support mindfulness, stress reduction, and emotional awareness. AI therapy bots and habit trackers are revolutionizing mental health support.',
    imageUrl: 'https://images.pexels.com/photos/818654/pexels-photo-818654.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'AI for Life',
    readTime: 6,
  },
  {
    id: 3,
    title: 'Micro Habits: The 1% Rule for a Better Life',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'October 30, 2023',
    excerpt: 'Small consistent actions can reshape your life. Here’s how the 1% rule transforms health, finance, and focus. Success doesn’t come from intensity but from consistency.',
    imageUrl: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Living & Self-Growth',
    readTime: 4,
  },
  {
    id: 4,
    title: 'Why Most People Fail to Stay Happy — The Psychology of Contentment',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'October 28, 2023',
    excerpt: 'The secret to lasting happiness lies not in goals but in aligning your expectations with reality. Modern happiness research shows the hedonic treadmill keeps us chasing more.',
    imageUrl: 'https://images.pexels.com/photos/3127880/pexels-photo-3127880.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Psychology & Mind',
    readTime: 7,
  },
  {
    id: 5,
    title: 'Digital Balance: How to Use Tech Without Letting It Use You',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'October 25, 2023',
    excerpt: 'Learn digital minimalism — a science-backed approach to use technology intentionally without feeling drained. The average person checks their phone 344 times per day.',
    imageUrl: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Technology & AI',
    readTime: 6,
  },
  {
    id: 6,
    title: 'Decoding the Market: An Introduction to ESG Investing',
    author: 'Goutham',
    authorAvatar: 'https://i.pravatar.cc/150?u=goutham',
    date: 'October 22, 2023',
    excerpt: 'ESG (Environmental, Social, and Governance) investing is more than a trend; it\'s a fundamental shift in how we evaluate companies. Discover what it means and why it matters for your portfolio.',
    imageUrl: 'https://images.pexels.com/photos/10777490/pexels-photo-10777490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Stocks, Business & Economy',
    readTime: 8,
  }
];

const parseArticleMarkdown = (markdown: string): Post | null => {
    try {
        const frontmatterMatch = markdown.match(/---\s*\n(.*?)\n---/s);
        if (!frontmatterMatch) return null;

        const frontmatter = frontmatterMatch[1];
        const content = markdown.substring(frontmatterMatch[0].length).trim();
        
        const metadata: { [key: string]: any } = {};
        frontmatter.split('\n').forEach(line => {
            const parts = line.split(':');
            if (parts.length > 1) {
                const key = parts[0].trim();
                const value = parts.slice(1).join(':').trim().replace(/^['"]|['"]$/g, '');
                if (key === 'id' || key === 'readTime') {
                    metadata[key] = parseInt(value, 10);
                } else {
                    metadata[key] = value;
                }
            }
        });

        if (!metadata.id || !metadata.title) return null;

        return { ...metadata, content } as Post;

    } catch (e) {
        console.error("Error parsing article markdown:", e);
        return null;
    }
};

// Function to get a single post with its content by fetching and parsing markdown
export const getPostById = async (id: number): Promise<Post | undefined> => {
    try {
        const response = await fetch(`/data/articles/${id}.md`);
        if (!response.ok) {
            console.error(`Post not found: /data/articles/${id}.md`);
            return undefined;
        }
        const markdown = await response.text();
        return parseArticleMarkdown(markdown) ?? undefined;
    } catch (e) {
        console.error(`Could not load or parse post with id: ${id}`, e);
        return undefined;
    }
};