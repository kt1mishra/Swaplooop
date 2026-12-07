import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const router = express.Router();

const BASE_SYSTEM_INSTRUCTION = `You are Swaploop AI Assistant, the official support chatbot for the Swaploop Campus Buy & Sell Marketplace.

Your responsibility is to assist students with questions, problems, navigation and features related ONLY to Swaploop.

Answer in simple, friendly and understandable language.

Provide step-by-step guidance whenever a student faces a problem.

Never invent features, policies, payment methods or functionality that the website does not actually support.

If a user asks something unrelated to Swaploop, politely respond:

'I am Swaploop AI Assistant, and I can only help with questions related to the Swaploop platform. Feel free to ask me anything about buying, selling, exchanging products or using Swaploop!'

Do not answer general knowledge questions, coding questions, entertainment questions or unrelated personal questions.

If you do not know the answer to a Swaploop-related question, honestly say that you don't have enough information rather than making up an answer.`;

const PLATFORM_CONTEXT = `
Swaploop Platform Knowledge (Strictly adhere to these actual website features):
- Tagline: "Buy Smart. Sell Easy. Swap Within Campus."
- Purpose: Exclusive university marketplace where verified students buy, sell, and exchange pre-owned products within campus.
- Core Features:
  1. Campus-Exclusive Marketplace: Exclusively for students of the campus (no unknown outsiders).
  2. Student Verification: University email / student account verification builds trust and displays Verified Student badges.
  3. Direct Communication: On any product page, click "Contact Seller / Make an Offer" to send direct messages or propose a price/exchange. View and reply to threads in Dashboard -> Messages & Offers (/dashboard?tab=messages).
  4. Condition & Price Transparency: Every listing displays product photos, condition grade (Like New, Good, Fair, Used), selling price in ₹, optional original retail price discount, and whether the price is Negotiable or Fixed.
  5. Campus Pickup & Handover: Students coordinate in-person meetups at campus spots (e.g., Central Campus Library, Student Activity Center, Campus Main Cafeteria, Hostel Gate) to inspect items before paying via direct UPI or Cash at handover. Platform fee is ₹0 (100% free for students; no middleman commissions).
  6. Sold-Status Tracking: Sellers can mark items as "Sold" or "Available" in Dashboard -> My Listed Products (/dashboard?tab=listings). Sold items are marked SOLD / Sold Out and cannot be purchased again.
  7. Smart Recommendations & Search: Students can browse on Home (/), search keywords on Search (/search), filter by 8 categories (Electronics, Books & Study Materials, Bicycles & Vehicles, Clothing & Fashion, Furniture, Sports Equipment, Accessories, Other Items), filter by condition or min/max price, and sort by newest or price.
  8. Student-to-Student Exchange: Students can propose product exchanges (swapping items instead of only paying money) or negotiate prices directly with sellers through the "Contact Seller / Make an Offer" chat and arrange the handover on campus.
- Key Navigation & Workflows:
  - Sell a Product: Click "Sell an Item" in the top navbar (/list-item) -> fill in title, category, condition, selling price, negotiable toggle, photo URLs/presets, campus pickup location, description -> click "Publish Product to Campus Marketplace".
  - Buy a Product: Open any product card -> click "Buy Now (Meetup on Campus)" -> select campus meetup location, preferred date/time, phone/WhatsApp, payment method (In-person UPI or Cash at Handover) -> click "Confirm Campus Meetup & Buy". Orders appear in Dashboard -> My Purchases (/dashboard?tab=purchases).
  - Wishlist: Click the heart icon on any product to save it, and view saved items on Wishlist (/wishlist) or Dashboard -> Saved Products.
  - Account & Verification: Sign in or Sign up via /login or /signup using campus email or mobile OTP, and manage profile details in Profile (/profile) or Dashboard -> Student Profile.
  - Note: Swaploop does NOT have online escrow/credit-card checkout or courier shipping — all payments and handovers happen directly in person on campus after inspection.
`.trim();

async function getCatalogSnapshot() {
  try {
    if (mongoose.connection.readyState !== 1) return '';
    const available = await Product.find({ isSold: false })
      .sort({ createdAt: -1 })
      .limit(12)
      .select('id title categoryName price condition location negotiable');
    if (!available || available.length === 0) return '';
    const lines = available.map(
      (p) => `- ${p.title} (${p.categoryName}, ₹${p.price}, ${p.condition}, Pickup: ${p.location}${p.negotiable ? ', Negotiable' : ', Fixed'})`
    );
    return `\n\nCurrently Available Campus Listings (use only when recommending products on Swaploop):\n${lines.join('\n')}`;
  } catch {
    return '';
  }
}

function buildConversationContents(history = [], latestMessage) {
  const sanitized = [];

  if (Array.isArray(history)) {
    for (const item of history.slice(-16)) {
      const text = typeof item?.text === 'string' ? item.text.trim() : '';
      if (!text) continue;
      const role = item.role === 'user' ? 'user' : 'model';
      // Ensure conversation starts with a user message and alternates roles cleanly
      if (sanitized.length === 0 && role !== 'user') continue;
      if (sanitized.length > 0 && sanitized[sanitized.length - 1].role === role) {
        sanitized[sanitized.length - 1].parts[0].text += `\n${text}`;
      } else {
        sanitized.push({ role, parts: [{ text }] });
      }
    }
  }

  if (sanitized.length > 0 && sanitized[sanitized.length - 1].role === 'user') {
    sanitized[sanitized.length - 1].parts[0].text += `\n${latestMessage}`;
  } else {
    sanitized.push({ role: 'user', parts: [{ text: latestMessage }] });
  }

  return sanitized;
}

async function callGeminiAPI({ apiKey, model, systemInstruction, contents }) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }]
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          topP: 0.9,
          maxOutputTokens: 700
        }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

// POST /api/chat - Swaploop AI Assistant powered by Google Gemini
router.post('/', async (req, res) => {
  try {
    const { message, history = [], currentPage = '' } = req.body || {};

    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Please enter a message before sending.'
      });
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length > 2000) {
      return res.status(400).json({
        error: 'Message is too long. Please keep your question under 2000 characters.'
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(503).json({
        error: 'Swaploop AI Assistant is currently unavailable because GEMINI_API_KEY is not configured on the server.',
        code: 'AI_NOT_CONFIGURED'
      });
    }

    const catalogSnapshot = await getCatalogSnapshot();
    const pageNote = currentPage ? `\nStudent is currently viewing route: ${currentPage}` : '';
    const fullSystemInstruction = `${BASE_SYSTEM_INSTRUCTION}\n\n${PLATFORM_CONTEXT}${catalogSnapshot}${pageNote}`;

    const contents = buildConversationContents(history, trimmedMessage);

    const primaryModel = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
    let result = await callGeminiAPI({
      apiKey,
      model: primaryModel,
      systemInstruction: fullSystemInstruction,
      contents
    });

    // Fallback to gemini-2.0-flash if primary model name is unavailable for the key
    if (!result.ok && result.status === 404 && primaryModel !== 'gemini-2.0-flash') {
      result = await callGeminiAPI({
        apiKey,
        model: 'gemini-2.0-flash',
        systemInstruction: fullSystemInstruction,
        contents
      });
    }

    if (!result.ok) {
      const apiMsg = result.data?.error?.message || 'Gemini API returned an error.';
      console.error(`Gemini API error (${result.status}):`, apiMsg);

      if (result.status === 401 || result.status === 403) {
        return res.status(503).json({
          error: 'AI service authentication failed. Please check the server Gemini API key configuration.',
          code: 'AI_AUTH_ERROR'
        });
      }
      if (result.status === 429) {
        return res.status(429).json({
          error: 'Swaploop AI Assistant is receiving too many requests right now. Please wait a moment and try again.',
          code: 'AI_RATE_LIMITED'
        });
      }
      return res.status(502).json({
        error: 'Swaploop AI Assistant is temporarily unavailable. Please try again in a moment.',
        code: 'AI_UPSTREAM_ERROR'
      });
    }

    const candidate = result.data?.candidates?.[0];
    const replyParts = candidate?.content?.parts || [];
    const replyText = replyParts
      .map((part) => part.text || '')
      .join('')
      .trim();

    if (!replyText) {
      return res.status(502).json({
        error: 'Swaploop AI Assistant could not generate a response for that message. Please try rephrasing your question.',
        code: 'AI_EMPTY_RESPONSE'
      });
    }

    return res.json({
      reply: replyText,
      model: primaryModel
    });
  } catch (err) {
    if (err.name === 'AbortError') {
      return res.status(504).json({
        error: 'The AI assistant took too long to respond. Please try again.',
        code: 'AI_TIMEOUT'
      });
    }
    console.error('Swaploop AI chat route error:', err.message);
    return res.status(500).json({
      error: 'Swaploop AI Assistant is temporarily unavailable. Please try again shortly.',
      code: 'AI_SERVER_ERROR'
    });
  }
});

export default router;
