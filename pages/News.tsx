import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { availableNewsDates, getNewsByDate, formatNewsDate } from '../data/news';
import type { NewsDay, NewsHighlight } from '../types';
import { LoadingIcon } from '../components/icons/LoadingIcon';
import ShareButton from '../components/ShareButton';
import LatestNewsHighlight from '../components/LatestNewsHighlight';
import NewsHighlightCard from '../components/NewsHighlightCard';
import DatePickerCalendar from '../components/DatePickerCalendar';
import { CalendarIcon } from '../components/icons/CalendarIcon';

const STORAGE_KEY = 'coreverse_read_news_items';

const NewsPage: React.FC = () => {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [newsData, setNewsData] = useState<NewsDay | null | undefined>(undefined);
    const [latestHighlight, setLatestHighlight] = useState<NewsHighlight | null | undefined>(undefined);
    const [readItems, setReadItems] = useState<Set<string>>(new Set());
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    
    // Load read items from localStorage on initial mount
    useEffect(() => {
        try {
            const storedReadItems = localStorage.getItem(STORAGE_KEY);
            if (storedReadItems) {
                setReadItems(new Set(JSON.parse(storedReadItems)));
            }
        } catch (error) {
            console.error('Failed to load read news items from localStorage', error);
        }
    }, []);

    // Get the initial date from URL hash or default to the latest
    useEffect(() => {
        const hash = window.location.hash;
        const dateFromHash = hash.startsWith('#/news/') ? hash.substring('#/news/'.length) : null;
        
        if (dateFromHash && availableNewsDates.includes(dateFromHash)) {
            setSelectedDate(dateFromHash);
        } else {
            // Default to the first (latest) date in the list
            if (availableNewsDates.length > 0) {
              setSelectedDate(availableNewsDates[0]);
            }
        }
    }, []);

    // Fetch news when selectedDate changes
    useEffect(() => {
        const fetchNews = async () => {
            if (!selectedDate) return;

            setNewsData(undefined); // Set loading state
            const data = await getNewsByDate(selectedDate);
            setNewsData(data);

            // Update URL hash
            window.location.hash = `#/news/${selectedDate}`;
        };

        fetchNews();
    }, [selectedDate]);
    
    // Fetch latest news for the banner
    useEffect(() => {
        const fetchLatest = async () => {
            if (availableNewsDates.length > 0) {
                const latestDate = availableNewsDates[0];
                const data = await getNewsByDate(latestDate);
                if (data && data.highlights.length > 0) {
                    setLatestHighlight(data.highlights[0]);
                } else {
                    setLatestHighlight(null);
                }
            } else {
                setLatestHighlight(null);
            }
        };
        fetchLatest();
    }, []); // Run only on mount

    // Update document title
    useEffect(() => {
        document.title = "News - Coreverse";
        const metaDescriptionTag = document.querySelector('meta[name="description"]');
        if (metaDescriptionTag) {
            metaDescriptionTag.setAttribute('content', 'Daily news highlights from the world of tech, finance, and culture.');
        }
    }, []);
    
    // Memoized highlights
    const highlights = useMemo(() => {
        if (!newsData?.highlights) return [];
        return newsData.highlights;
    }, [newsData]);

    const handleMarkAsRead = (link: string) => {
        setReadItems(prevReadItems => {
            const newReadItems = new Set(prevReadItems);
            newReadItems.add(link);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(newReadItems)));
            } catch (error) {
                console.error('Failed to save read news items to localStorage', error);
            }
            return newReadItems;
        });
    };

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
        setIsCalendarOpen(false); // Close calendar on selection
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            {latestHighlight && (
                 <LatestNewsHighlight
                    highlight={latestHighlight}
                    isRead={readItems.has(latestHighlight.link)}
                    onRead={() => handleMarkAsRead(latestHighlight.link)}
                />
            )}
            
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-white">Daily News</h1>
                <p className="text-lg text-stone-600 dark:text-stone-300 mt-4">
                    Catch up on the latest highlights. Select a date from the calendar to begin.
                </p>
            </div>
            
             {/* Date Picker Button */}
            <div className="flex justify-center mb-12">
                <button
                    onClick={() => setIsCalendarOpen(true)}
                    className="flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-sm hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-color)]"
                    aria-haspopup="dialog"
                    aria-expanded={isCalendarOpen}
                >
                    <CalendarIcon className="w-5 h-5 text-stone-500 dark:text-stone-400" />
                    <span className="font-semibold text-stone-800 dark:text-stone-200">
                        {selectedDate ? formatNewsDate(selectedDate) : 'Select a Date'}
                    </span>
                </button>
            </div>

            {/* Calendar Modal */}
             <AnimatePresence>
                {isCalendarOpen && (
                    <DatePickerCalendar
                        availableDates={availableNewsDates}
                        selectedDate={selectedDate}
                        onDateSelect={handleDateSelect}
                        onClose={() => setIsCalendarOpen(false)}
                    />
                )}
            </AnimatePresence>


            <main>
                <AnimatePresence mode="wait">
                    {newsData === undefined && (
                        <motion.div key="loader" className="flex justify-center items-center h-96">
                            <LoadingIcon className="w-12 h-12 text-[var(--accent-color)]" />
                        </motion.div>
                    )}
                    {newsData === null && selectedDate && (
                        <motion.div 
                            key="not-found"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-16"
                        >
                            <h3 className="text-2xl font-semibold text-stone-700 dark:text-stone-200">News Not Found</h3>
                            <p className="text-stone-500 dark:text-stone-400 mt-2">Could not load news for the selected date.</p>
                        </motion.div>
                    )}
                    {newsData && (
                        <motion.div
                            key={selectedDate}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                                    {formatNewsDate(newsData.date)}
                                </h2>
                                <ShareButton 
                                    url={`${window.location.origin}${window.location.pathname}#/news/${selectedDate}`}
                                    title={`News for ${formatNewsDate(newsData.date)} - Coreverse`}
                                />
                            </div>
                            
                            {highlights.length > 0 ? (
                                <div className="space-y-8">
                                    {highlights.map((highlight) => (
                                        <NewsHighlightCard
                                            key={highlight.link}
                                            highlight={highlight}
                                            isRead={readItems.has(highlight.link)}
                                            onRead={() => handleMarkAsRead(highlight.link)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-16">
                                    <h3 className="text-2xl font-semibold text-stone-700 dark:text-stone-200">No Highlights for this Day</h3>
                                    <p className="text-stone-500 dark:text-stone-400 mt-2">Please select another date.</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348"
     crossorigin="anonymous"></script>

export default NewsPage;