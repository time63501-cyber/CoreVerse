import React, { useState, useRef, useEffect } from 'react';
// FIX: Import Gemini API modules and necessary types.
// import { GoogleGenAI, Modality } from '@google/genai';
// import { decode, decodeAudioData } from '../utils/audio';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { LoadingIcon } from './icons/LoadingIcon';

interface TTSPlayerProps {
  textToSpeak: string;
}

const TTSPlayer: React.FC<TTSPlayerProps> = ({ textToSpeak }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState(1);
  const playbackRates = [0.75, 1, 1.25, 1.5];

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const currentTextRef = useRef<string>('');
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const selectedVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;

    const pickVoice = (voices: SpeechSynthesisVoice[] | null) => {
      if (!voices || voices.length === 0) return null;
      // Prefer high-quality English voices commonly provided by browsers
      const preferredNames = /(google.*english|google.*us|microsoft|zira|samantha|alloy|neural|amy|emily|british|us)/i;
      const enVoices = voices.filter(v => /en/i.test(v.lang));
      const candidates = (enVoices.length ? enVoices : voices)
        .sort((a, b) => {
          const aScore = preferredNames.test(a.name) ? 1 : 0;
          const bScore = preferredNames.test(b.name) ? 1 : 0;
          // prefer non-default voices with higher score
          return bScore - aScore;
        });
      return candidates[0] || voices[0];
    };

    const setPreferred = () => {
      const v = synth.getVoices();
      voicesRef.current = v;
      selectedVoiceRef.current = pickVoice(v);
    };

    setPreferred();
    synth.addEventListener('voiceschanged', setPreferred);
    return () => synth.removeEventListener('voiceschanged', setPreferred);
  }, []);

  useEffect(() => {
    // Cleanup on unmount: stop any ongoing speech
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopPlayback = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setIsPlaying(false);
    setIsLoading(false);
  };

  // Helper to start speaking given text and rate
  const startSpeaking = (text: string, rate: number) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setError('Speech synthesis is not supported in this browser.');
      return;
    }
    const synth = window.speechSynthesis;
    // guard: don't attempt to speak while still speaking
    if (synth.speaking) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = rate;
    utter.pitch = 1;
    utter.volume = 1;
    // prefer selected voice when available
    if (selectedVoiceRef.current) {
      try {
        utter.voice = selectedVoiceRef.current;
        if (selectedVoiceRef.current.lang) utter.lang = selectedVoiceRef.current.lang;
      } catch {
        // ignore voice assignment errors
      }
    } else {
      // fallback language hint
      utter.lang = 'en-US';
    }

    utter.onstart = () => setIsPlaying(true);
    utter.onend = () => {
      setIsPlaying(false);
      utteranceRef.current = null;
    };
    utter.onerror = (ev: any) => {
      console.error('SpeechSynthesis error', ev);
      setError(ev?.error || "Sorry, we couldn't play this content. Please try again later.");
      setIsPlaying(false);
      utteranceRef.current = null;
    };

    utteranceRef.current = utter;
    try {
      synth.speak(utter);
    } catch (e) {
      console.error('speak error', e);
      setError('Could not play audio.');
    }
  };

  const handleSpeedChange = (rate: number) => {
    setError(null);
    setPlaybackRate(rate);

    // If not currently speaking, nothing else to do
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;

    // If speaking, restart with new rate. Wait a short time after cancel for browsers to finish the operation.
    if (synth.speaking || utteranceRef.current) {
      const text = (currentTextRef.current || textToSpeak || '').trim();
      if (!text) return;
      // cancel current speech then restart after a small delay
      try {
        synth.cancel();
      } catch (e) {
        console.warn('cancel error', e);
      }
      // small delay to avoid race conditions across browsers
      setTimeout(() => {
        // ensure nothing else is speaking
        if (synth.speaking) {
          // give a bit more time if still speaking
          setTimeout(() => startSpeaking(text, rate), 80);
        } else {
          startSpeaking(text, rate);
        }
      }, 60);
    }
  };

  const handlePlayPause = async () => {
    setError(null);
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setError('Speech synthesis is not supported in this browser.');
      return;
    }

    const synth = window.speechSynthesis;

    // If currently speaking and not paused -> pause
    if (synth.speaking && !synth.paused) {
      try {
        synth.pause();
        setIsPlaying(false);
      } catch {
        setError('Could not pause audio.');
      }
      return;
    }

    // If paused -> resume
    if (synth.paused) {
      try {
        synth.resume();
        setIsPlaying(true);
      } catch {
        setError('Could not resume audio.');
      }
      return;
    }

    // Not speaking -> start new
    setIsLoading(true);
    try {
      const text = (textToSpeak || '').trim();
      if (!text) {
        setError('No text provided for speech.');
        setIsLoading(false);
        return;
      }
      currentTextRef.current = text;

      // Ensure any previous speech is stopped before starting
      try {
        synth.cancel();
      } catch (e) {
        // ignore
      }
      // short delay so cancel has effect across browsers
      setTimeout(() => {
        startSpeaking(text, playbackRate);
      }, 60);
    } catch (err) {
      console.error('Error with speech synthesis:', err);
      setError("Sorry, we couldn't play this content. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-8 p-6 bg-stone-100 dark:bg-stone-800/50 rounded-lg border border-stone-200 dark:border-stone-700">
      <div className="flex flex-col items-center space-y-4">
        <h3 className="text-lg font-semibold text-stone-700 dark:text-stone-300">Listen to this article</h3>
        <div className="relative">
          <button
            onClick={handlePlayPause}
            disabled={isLoading}
            className="flex items-center justify-center w-20 h-20 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 disabled:bg-stone-400 dark:disabled:bg-stone-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/50 transition-all duration-300 ease-in-out transform hover:scale-105"
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
          >
            {isLoading ? <LoadingIcon className="w-10 h-10" /> : isPlaying ? <PauseIcon className="w-10 h-10" /> : <PlayIcon className="w-10 h-10 ml-1" />}
          </button>
          <div
            className={`absolute inset-0 rounded-full border-4 border-amber-500 transition-opacity duration-500 ${isLoading ? 'animate-spin opacity-100' : 'opacity-0 pointer-events-none'}`}
            style={{ animationDirection: 'reverse' }}
          ></div>
        </div>
        {error && <p className="text-sm text-red-500 text-center mt-3 max-w-xs">{error}</p>}
      </div>
      <div className="flex items-center space-x-2 pt-2">
        <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Speed:</span>
        {playbackRates.map((rate) => (
          <button
            key={rate}
            onClick={() => handleSpeedChange(rate)}
            className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors duration-200 ${
              playbackRate === rate
                ? 'bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900'
                : 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600'
            }`}
          >
            {rate}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default TTSPlayer;