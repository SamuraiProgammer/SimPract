// components/pricingComponent/Tooltip.jsx
import { useState } from 'react';

export default function Tooltip({ children, content, position = 'top' }) {
  const [show, setShow] = useState(false);

  // Position classes for the tooltip bubble
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses = {
    top: 'bottom-[-6px] left-1/2 -translate-x-1/2 border-t-gray-800',
    bottom: 'top-[-6px] left-1/2 -translate-x-1/2 border-b-gray-800',
    left: 'right-[-6px] top-1/2 -translate-y-1/2 border-l-gray-800',
    right: 'left-[-6px] top-1/2 -translate-y-1/2 border-r-gray-800',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}    // for accessibility (keyboard/focus)
      onBlur={() => setShow(false)}
      tabIndex={0}                     // make it focusable
    >
      {children}

      {show && (
        <div
          className={`absolute z-50 whitespace-nowrap px-3 py-2 text-sm text-white bg-gray-800 rounded-md shadow-lg pointer-events-none transition-opacity duration-150 opacity-100 ${positionClasses[position] || positionClasses.top}`}
        >
          {content}

          {/* Small arrow */}
          <div
            className={`absolute w-0 h-0 border-6 border-transparent ${arrowClasses[position] || arrowClasses.top}`}
          />
        </div>
      )}
    </div>
  );
}