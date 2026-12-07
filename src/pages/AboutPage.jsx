import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Leaf,
  Recycle,
  ShieldCheck,
  Coins,
  ChevronDown,
  ArrowRight,
  Heart,
  Users,
  Award,
  ShoppingBag,
  Tag
} from 'lucide-react';

const FAQS = [
  {
    q: 'How does buying and selling work on campus?',
    a: 'Students list items they no longer need with photos, description, and price. Buyers can browse, negotiate prices via chat, and arrange safe in-person meetups at popular campus locations (like the Library or Cafeteria) to inspect and pay directly.'
  },
  {
    q: 'Can one student both buy and sell products?',
    a: 'Yes! SwapLoop uses a unified student account. A graduating senior can sell their bicycle and textbooks to juniors while simultaneously buying a desk lamp or monitor from another student.'
  },
  {
    q: 'How does SwapLoop promote campus sustainability?',
    a: 'Every year, thousands of reusable textbooks, calculators, cycles, and electronics are discarded or left behind. SwapLoop promotes a zero-waste campus economy by passing quality items down to next semester students.'
  },
  {
    q: 'Are transactions safe from scammers outside university?',
    a: 'SwapLoop is an exclusive university marketplace. Both buyers and sellers are verified students with college ID verification. All transactions happen in person on campus.'
  },
  {
    q: 'Is there any fee or commission on sales?',
    a: 'Listing is 100% free! Students keep 100% of their selling price. There are no middleman commission fees for students.'
  }
];

export const AboutPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Mission Statement Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100 text-[#0b2546] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>Our Campus Mission</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Buy Smart. Sell Easy. Swap Within Campus.
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Your campus marketplace to discover affordable pre-owned products, sell unused items and connect with fellow students. Give your unused belongings a new life with Swaploop.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#ea580c] flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Student Affordability</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Why pay retail prices for new textbooks or calculators when you can buy gently used ones from graduating seniors at a fraction of the cost?
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Recycle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Circular Campus Economy</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every peer transaction extends product lifecycles, cuts landfill waste, and keeps college goods actively circulating within the university community.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Campus Exclusive Trust</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Built on verified student identification, in-person campus inspection, and direct communication without dealing with external strangers.
            </p>
          </div>
        </div>

        {/* Sustainability Impact Section */}
        <section id="sustainability" className="bg-gradient-to-br from-[#0b2546] via-slate-900 to-[#07192f] text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block mb-2">
              Environmental Impact Metrics
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Sustainability in Action on Campus
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              By circulating pre-owned goods on SwapLoop, university students achieve measurable real-world savings:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="text-3xl sm:text-4xl font-black text-orange-400">1,240 kg</div>
              <div className="text-xs font-bold text-white mt-1">CO₂ Emissions Prevented</div>
              <div className="text-[11px] text-slate-300 mt-1">Equivalent to planting 56 mature trees</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="text-3xl sm:text-4xl font-black text-teal-400">450+</div>
              <div className="text-xs font-bold text-white mt-1">Items Rehomed</div>
              <div className="text-[11px] text-slate-300 mt-1">Saved from campus hostel disposal</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="text-3xl sm:text-4xl font-black text-amber-300">₹4.8L+</div>
              <div className="text-xs font-bold text-white mt-1">Direct Student Savings</div>
              <div className="text-[11px] text-slate-300 mt-1">Saved on college gear and study materials</div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faqs" className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold text-[#ea580c] uppercase tracking-wider block mb-1">Got Questions?</span>
            <h2 className="text-2xl font-black text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="border border-slate-200/90 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between font-bold text-sm text-slate-800 hover:text-[#ea580c] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Ready to join CTA */}
        <div className="bg-[#0b2546] rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Ready to Buy or Sell on Campus?</h2>
          <p className="text-slate-300 text-sm max-w-md mx-auto">
            Find what you need or give unused belongings a second life. Join your fellow university students on SwapLoop!
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              to="/"
              className="px-6 py-3 bg-[#ea580c] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer"
            >
              Explore Products
            </Link>
            <Link
              to="/list-item"
              className="px-6 py-3 bg-white hover:bg-slate-100 text-[#0b2546] font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer"
            >
              Sell an Item
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
