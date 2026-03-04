import type { Post, PostPreview } from '../../types';

// Statically define the post previews for list pages.
// This avoids needing to fetch and parse all markdown files just for the list view.
// The full content is fetched only on the detail page.
export const posts: PostPreview[] = [
  {
    id: 1,
    title: 'Financial Calm: 3 Steps to Stop Worrying About Money',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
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
    authorAvatar: '/images/avatar-abstract.svg',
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
    authorAvatar: '/images/avatar-abstract.svg',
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
    authorAvatar: '/images/avatar-abstract.svg',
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
    authorAvatar: '/images/avatar-abstract.svg',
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
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'October 22, 2023',
    excerpt: 'ESG (Environmental, Social, and Governance) investing is more than a trend; it\'s a fundamental shift in how we evaluate companies. Discover what it means and why it matters for your portfolio.',
    imageUrl: 'https://images.pexels.com/photos/10777490/pexels-photo-10777490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Stocks, Business & Economy',
    readTime: 8,
  }
  ,
  {
    id: 7,
    title: 'Budgeting for Beginners: A Practical 5-Step Plan',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'December 01, 2024',
    excerpt: 'A simple, actionable five-step budgeting plan for beginners that focuses on behavior, automation, and margin — not extreme austerity.',
    imageUrl: 'https://images.pexels.com/photos/259924/pexels-photo-259924.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Finance & Wealth',
    readTime: 6,
  },
  {
    id: 8,
    title: 'AI Tools to Boost Daily Productivity — Practical Picks',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'December 05, 2024',
    excerpt: 'A pragmatic roundup of AI tools that help manage email, automate meetings, and summarize long-form content without adding friction.',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'AI for Life',
    readTime: 7,
  },
  {
    id: 9,
    title: 'Morning Routines That Ground High-Performers',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'December 10, 2024',
    excerpt: 'Short, evidence-backed morning habits you can adopt to improve focus, mood, and decision-making throughout the day.',
    imageUrl: 'https://images.pexels.com/photos/4050299/pexels-photo-4050299.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Living & Self-Growth',
    readTime: 5,
  },
  {
    id: 10,
    title: "The Beginner's Guide to Index Funds and Passive Investing",
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'December 15, 2024',
    excerpt: 'Why index funds are a reliable foundation for most portfolios and how to get started with a simple, low-cost approach.',
    imageUrl: 'https://images.pexels.com/photos/210587/pexels-photo-210587.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Stocks, Business & Economy',
    readTime: 8,
  },
  {
    id: 11,
    title: 'Mindful Tech Use: 6 Rules to Reclaim Your Attention',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'December 20, 2024',
    excerpt: 'Six practical rules to reduce attention fragmentation and build a healthier, more intentional relationship with technology.',
    imageUrl: 'https://images.pexels.com/photos/3184318/pexels-photo-3184318.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Technology & AI',
    readTime: 7,
  },
  {
    id: 12,
    title: 'Cognitive Biases That Sabotage Your Decisions (and How to Counter Them)',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'January 05, 2025',
    excerpt: 'A concise guide to common cognitive biases and practical techniques to reduce their influence on your choices.',
    imageUrl: 'https://images.pexels.com/photos/356043/pexels-photo-356043.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Psychology & Mind',
    readTime: 9,
  },
  {
    id: 13,
    title: 'A Beginner’s Guide to Mindful Investing',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'January 12, 2025',
    excerpt: 'How to balance financial goals with psychological resilience so investing supports your life rather than stresses it.',
    imageUrl: 'https://images.pexels.com/photos/4386460/pexels-photo-4386460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Finance & Wealth',
    readTime: 7,
  },
  {
    id: 14,
    title: 'How to Build a Reading Habit That Lasts',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'January 20, 2025',
    excerpt: 'Small tactics to make reading a daily habit: tiny goals, environment design, and social accountability.',
    imageUrl: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Living & Self-Growth',
    readTime: 6,
  },
  {
    id: 15,
    title: 'Practical Guide to Sleep Hygiene for Better Focus',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'January 28, 2025',
    excerpt: 'Small changes to your evening routine that improve sleep quality and daytime focus without expensive gadgets.',
    imageUrl: 'https://images.pexels.com/photos/935777/pexels-photo-935777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Living & Self-Growth',
    readTime: 6,
  },
  {
    id: 16,
    title: 'Intro to Sustainable Business: What ESG Means for Founders',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'February 05, 2025',
    excerpt: 'A concise primer for founders on what ESG metrics mean, why they matter to investors, and practical first steps.',
    imageUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Stocks, Business & Economy',
    readTime: 8,
  },
  {
    id: 18,
    title: 'Small Models, Big Impact: AI on Everyday Devices',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'November 18, 2025',
    excerpt: 'How smaller, efficient AI models are transforming mobile and embedded devices — for privacy, speed, and new user experiences.',
    imageUrl: 'https://images.pexels.com/photos/3807695/pexels-photo-3807695.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Technology & AI',
    readTime: 10,
  },
  {
    id: 19,
    title: 'Why Regulation and AI Safety Are Becoming Non-Negotiable',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'November 18, 2025',
    excerpt: 'As AI systems become more powerful and integrated into society, regulators, researchers, and industry leaders are uniting on one principle: safety and transparency must come first.',
    imageUrl: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Technology & AI',
    readTime: 8,
  },
  {
    id: 20,
    title: 'AI Augmentation, Not Replacement: How to Future-Proof Your Career in 2026',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'March 02, 2026',
    excerpt: 'AI isn\'t coming for your job—it\'s coming to transform it. The workers thriving in 2026 understand a fundamental shift: AI is a tool that amplifies human judgment, not a replacement for it. Here\'s how to position yourself in this new era.',
    imageUrl: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'AI for Life',
    readTime: 8,
  },
  {
    id: 21,
    title: 'The 2026 Financial Reset: Building Wealth in an Uncertain Economy',
    author: 'Goutham',
    authorAvatar: '/images/avatar-abstract.svg',
    date: 'March 04, 2026',
    excerpt: 'Interest rates, inflation, market volatility—the economic landscape in 2026 demands a new approach to personal finance. Here\'s how to build real wealth despite uncertainty.',
    imageUrl: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Finance & Wealth',
    readTime: 9,
  },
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