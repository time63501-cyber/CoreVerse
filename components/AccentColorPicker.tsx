import React from 'react';
import { useTheme, ACCENT_COLORS } from '../contexts/ThemeContext';
import { CheckIcon } from './icons/CheckIcon';

const AccentColorPicker: React.FC = () => {
  const { accentColor, setAccentColor } = useTheme();

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm font-medium text-stone-600 dark:text-stone-400 hidden sm:inline">Accent:</span>
      <div className="flex items-center space-x-2">
        {Object.entries(ACCENT_COLORS).map(([name, color]) => (
          <button
            key={name}
            onClick={() => setAccentColor(color)}
            className="w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4] dark:focus-visible:ring-offset-stone-900"
            // FIX: Replaced invalid `ringColor` style property with `--tw-ring-color` CSS custom property.
            // This allows Tailwind's `ring-2` utility to use the dynamic color for the focus ring.
            // FIX: Cast the style object to `React.CSSProperties` to allow CSS custom properties and resolve the TypeScript error.
            style={{ backgroundColor: color, '--tw-ring-color': color } as React.CSSProperties}
            aria-label={`Set accent color to ${name}`}
          >
            {accentColor === color && (
              <span className="text-white">
                <CheckIcon />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AccentColorPicker;