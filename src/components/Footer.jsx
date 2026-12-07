import React from 'react';
import { Link } from 'react-router-dom';
import SwapLoopLogo from './SwapLoopLogo';
import {
  ShieldCheck,
  Heart,
  Mail,
  MapPin,
  Sparkles,
  Recycle,
  HelpCircle,
  FileText
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const Footer = () => {
  const { updateFilters } = useApp();

  return (
    <footer className="bg-[#07192f] text-slate-400 text-sm mt-auto border-t border-slate-800">
      {/* Upper Highlight Strip */}
      <div className="border-b border-slate-800/80 bg-[#0b2546]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#ea580c] flex items-center justify-center shrink-0 border border-orange-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Verified Student IDs</p>
              <p className="text-xs text-slate-400">Campus peer network with verified university accounts</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20">
              <Recycle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Zero-Waste Campus Economy</p>
              <p className="text-xs text-slate-400">Promoting reuse and reducing electronic & textile waste</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">100% Free to List</p>
              <p className="text-xs text-slate-400">Keep 100% of your sales money with direct campus meetups</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block p-1 bg-white rounded-xl">
              <SwapLoopLogo size="normal" />
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              SwapLoop is an exclusive university marketplace where students can buy and sell pre-owned products within the campus. Buy Smart. Sell Easy. Swap Within Campus.
            </p>
            {/* Social SVGs */}
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Popular Categories</h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(1, 6).map(c => (
                <li key={c.id}>
                  <button
                    onClick={() => updateFilters({ category: c.id })}
                    className="hover:text-[#ea580c] transition-colors text-left"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Explore</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-[#ea580c] transition-colors">
                  About SwapLoop
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-[#ea580c] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/list-item" className="hover:text-[#ea580c] transition-colors">
                  Sell an Item
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=listings" className="hover:text-[#ea580c] transition-colors">
                  My Listed Products
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=purchases" className="hover:text-[#ea580c] transition-colors">
                  My Purchases
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=messages" className="hover:text-[#ea580c] transition-colors">
                  Messages & Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Trust */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Trust & Safety</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about#sustainability" className="hover:text-[#ea580c] transition-colors">
                  Sustainability Mission
                </Link>
              </li>
              <li>
                <Link to="/about#faqs" className="hover:text-[#ea580c] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <span className="text-slate-400">Campus In-Person Meetup Safety</span>
              </li>
              <li>
                <span className="text-slate-500">Terms & Conditions</span>
              </li>
              <li>
                <span className="text-slate-500">Privacy Policy</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SwapLoop. Exclusive University Buy & Sell Marketplace.</p>
          <div className="flex items-center gap-1">
            <span>Designed for college innovation presentation</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mx-1"></span>
            <span>Prototype v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
