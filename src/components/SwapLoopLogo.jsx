import React from 'react';
import { Link } from 'react-router-dom';

export const SwapLoopLogo = ({ size = 'normal', showTagline = false }) => {
  const isLarge = size === 'large';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group select-none">
      {/* Circular Exchange / Infinity Loop Icon in Blue & Orange */}
      <div className={`relative flex items-center justify-center ${isLarge ? 'w-11 h-11' : 'w-9 h-9'} rounded-xl bg-gradient-to-tr from-[#0b2546] via-blue-700 to-[#ea580c] p-0.5 shadow-md shadow-[#0b2546]/20 group-hover:shadow-orange-500/35 transition-all duration-300 group-hover:scale-105`}>
        <div className="w-full h-full bg-[#07192f] rounded-[10px] flex items-center justify-center overflow-hidden relative">
          <svg
            className={`${isLarge ? 'w-6 h-6' : 'w-5 h-5'} text-[#ea580c] group-hover:rotate-180 transition-transform duration-700 ease-in-out`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Infinite looping exchange arrows */}
            <path d="M7 10h10a4 4 0 0 1 0 8H9" stroke="#f97316" />
            <path d="m13 6-4 4 4 4" stroke="#f97316" />
            <path d="M17 14H7a4 4 0 0 1 0-8h8" stroke="#3b82f6" />
            <path d="m11 18 4-4-4-4" stroke="#3b82f6" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight text-[#0b2546] ${isLarge ? 'text-2xl' : 'text-xl'}`}>
            Swap<span className="text-[#ea580c]">loop</span>
          </span>
          <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.5 bg-orange-100 text-[#ea580c] rounded-full tracking-wide uppercase border border-orange-200">
            Campus Buy & Sell
          </span>
        </div>
        {showTagline && (
          <span className="text-xs text-slate-500 font-medium tracking-normal mt-0.5">
            Buy Smart. Sell Easy. Swap Within Campus.
          </span>
        )}
      </div>
    </Link>
  );
};

export default SwapLoopLogo;
