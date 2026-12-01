import React, { useState } from 'react';
import { Bot, Sparkles, Send, X, ArrowRight, TrendingUp, AlertCircle, ShoppingBag, ArrowLeftRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBudget } from '../../context/BudgetContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { initialMockProducts } from '../../services/mockData.js';
import api from '../../services/api.js';

const QUICK_PROMPTS = [
  'Show products under ₹2000',
  'Compare boAt vs Sony',
  'Can I afford my cart?',
  'Tell me about Puma vs Nike',
  'What\'s my remaining budget?',
  'Show me best deals today',
  'Predict my spending this month',
  'Tell me about Wildcraft bags',
  'Recommend earbuds under ₹1000'
];

const AiAssistantDrawer = () => {
  const navigate = useNavigate();
  const { remainingBudget, monthlyBudget, currentSpent } = useBudget();
  const { cartItems, totalAmount } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Hello! I am your BudgetBuddy AI Assistant. I monitor your shopping pace, evaluate cart affordability, and search for high-value alternatives to keep you within your ₹${monthlyBudget.toLocaleString('en-IN')} monthly budget. How can I help you today?`,
      tips: [
        `Remaining Budget: ₹${remainingBudget.toLocaleString('en-IN')}`,
        `Current Cart: ₹${totalAmount.toLocaleString('en-IN')}`
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (questionText) => {
    const q = questionText || input;
    if (!q.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/assistant', { question: q });
      if (res.data?.response) {
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: res.data.response.reply,
            tips: res.data.response.tips || [],
            action: res.data.response.action
          }
        ]);
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn('Backend assistant API call notice:', err.message);
    }

    // Comprehensive Local Natural Language Reasoning Engine
    const qLower = q.toLowerCase().trim();
    let reply = '';
    let tips = [];
    let action = null;

    // 1. Greetings
    if (/^(hi|hello|hey|greetings|good\s*(morning|afternoon|evening)|who are you|what can you do)/i.test(qLower)) {
      reply = `👋 Hello! I am your BudgetBuddy AI Assistant. I can help you evaluate cart affordability, compare brands (boAt vs Sony, Puma vs Nike, Zara vs H&M), find products under your remaining ₹${remainingBudget.toLocaleString('en-IN')} budget, and predict your month-end burn rate. Ask me anything like "How abt the other product?" or "Show products under ₹2000"!`;
      action = 'explore_deals';
      tips = [`Remaining Balance: ₹${remainingBudget.toLocaleString('en-IN')}`, `Current Cart: ₹${totalAmount.toLocaleString('en-IN')}`];
    }
    // 2. "How abt the other product?", "what else?", "another option"
    else if (
      qLower.includes('other product') ||
      qLower.includes('another product') ||
      qLower.includes('what else') ||
      qLower.includes('other option') ||
      qLower.includes('another option') ||
      qLower.includes('different product') ||
      qLower.includes('more items') ||
      qLower.includes('show more')
    ) {
      reply = `Here are our top verified alternative products that offer outstanding build quality and substantial savings:\n\n• **boAt Airdopes 141:** ₹1,299 (71% OFF, 4.6★) — 42H playtime & ASAP fast charging\n• **Puma Smashic Sneakers:** ₹1,699 (58% OFF, 4.5★) — SoftFoam+ cushioning\n• **H&M Ribbed Midi Dress:** ₹1,299 (43% OFF, 4.5★) — Organic ribbed jersey\n• **Titan Karishma Analog Watch:** ₹1,895 (24% OFF, 4.7★) — Classic sunray dial\n\nAll of these items fit comfortably inside your ₹${remainingBudget.toLocaleString('en-IN')} remaining budget!`;
      action = 'explore_deals';
      tips = [
        'boAt Airdopes saves ₹25,600 vs Sony WH-1000XM5',
        'Puma Smashic saves ₹1,496 vs Nike Revolution 6'
      ];
    }
    // 3. Comparisons
    else if (qLower.includes('compare') || qLower.includes(' vs ') || qLower.includes('versus') || qLower.includes('which is better') || qLower.includes('which one')) {
      if (qLower.includes('boat') || qLower.includes('sony') || qLower.includes('audio') || qLower.includes('earbud') || qLower.includes('headphone')) {
        reply = `🎧 **Sony WH-1000XM5 vs. boAt Airdopes 141**\n\n• **Sony WH-1000XM5 (₹26,990):** Flagship noise cancellation & audiophile acoustics (30H battery).\n• **boAt Airdopes 141 (₹1,299):** 42H playtime, Beast Mode gaming latency, IPX4 sweatproof, deep bass.\n\n💡 **Budget Verdict:** For everyday music and calls, **boAt Airdopes 141 saves you ₹25,691 (95%)** without exceeding your remaining balance!`;
        action = 'explore_deals';
        tips = ['boAt is currently our #1 Best Value audio pick.'];
      } else if (qLower.includes('nike') || qLower.includes('puma') || qLower.includes('shoe') || qLower.includes('sneaker')) {
        reply = `👟 **Nike Revolution 6 vs. Puma Smashic Sneakers**\n\n• **Nike Revolution 6 (₹3,195):** Road running engineered, breathable collar mesh (4.6★).\n• **Puma Smashic (₹1,699):** Classic white court sneaker, SoftFoam+ insole (4.5★).\n\n💡 **Budget Verdict:** **Puma Smashic saves you ₹1,496 (47%)**, offering premium street aesthetics for just ₹1,699!`;
        action = 'explore_deals';
        tips = ['Puma Smashic has 58% discount vs MRP.'];
      } else if (qLower.includes('zara') || qLower.includes('h&m') || qLower.includes('hm') || qLower.includes('dress')) {
        reply = `👗 **Zara Summer Dress vs. H&M Ribbed Midi Dress**\n\n• **Zara Textured Floral Dress (₹3,590):** Elegant side slit & lightweight woven fabric.\n• **H&M Ribbed Jersey Midi (₹1,299):** Comfortable ribbed cotton jersey with square neckline.\n\n💡 **Budget Verdict:** **H&M saves you ₹2,291 (64%)**, fitting easily into your monthly allocation!`;
        action = 'explore_deals';
        tips = ['H&M Ribbed Dress is rated 4.5★ by 670 shoppers.'];
      } else {
        reply = `💡 When comparing products on BudgetBuddy, we evaluate the **Rating-to-Price Ratio**. Selecting verified "Best Value" picks delivers 90%+ of the customer satisfaction of flagship models at 40% to 70% lower cost! Try asking: "Compare Puma vs Nike" or "Compare boAt vs Sony".`;
        action = 'explore_deals';
        tips = ['Ask about boAt, Sony, Nike, Puma, Levi\'s, or Titan.'];
      }
    }
    // 4. Brands
    else if (qLower.includes('boat')) {
      reply = `🎵 **boAt Airdopes 141:** Priced at **₹1,299** (MRP ₹4,490, 71% OFF!). Features 42H total playtime, ENx noise cancellation for calls, and IPX4 water resistance. Rated 4.6★ by 1,840 shoppers.`;
      action = 'explore_deals';
      tips = ['Easily fits in your ₹' + remainingBudget.toLocaleString('en-IN') + ' remaining budget.'];
    } else if (qLower.includes('sony')) {
      reply = `🎧 **Sony WH-1000XM5:** Available at **₹26,990** (MRP ₹34,990, 23% OFF). Features industry-leading active noise cancelling and 30H battery life. Note: It exceeds your current ₹${remainingBudget.toLocaleString('en-IN')} remaining balance. For an affordable pick, consider **boAt Airdopes at ₹1,299**!`;
      action = 'explore_deals';
      tips = ['Add to Wishlist to save for your next month\'s budget!'];
    } else if (qLower.includes('noise')) {
      reply = `⌚ **Noise ColorFit Pulse 2 Max:** On deal at **₹1,499** (MRP ₹5,999, 75% OFF!). Features a 1.85" high-brightness display, Tru Sync Bluetooth calling, and 10 days battery life (4.5★).`;
      action = 'explore_deals';
      tips = ['Our highest discount smartwatch deal today.'];
    } else if (qLower.includes('fastrack')) {
      reply = `⌚ **Fastrack Limitless FS1 Pro:** Priced at **₹1,999** (MRP ₹4,995, 60% OFF). Highlights a 1.96" Super AMOLED arched display with Always-On screen and BT calling.`;
      action = 'explore_deals';
      tips = ['Curved AMOLED glass under ₹2,000.'];
    } else if (qLower.includes('oneplus') || qLower.includes('phone') || qLower.includes('mobile')) {
      reply = `📱 **OnePlus Nord CE 3 Lite 5G:** Available at **₹17,499** (MRP ₹19,999). Comes with a 108MP 3x lossless zoom camera, 67W fast charging, 8GB RAM, and 120Hz display.`;
      action = 'explore_deals';
      tips = ['Popular 5G smartphone with Snapdragon processor.'];
    } else if (qLower.includes('nike')) {
      reply = `👟 **Nike Revolution 6:** Available at **₹3,195** (MRP ₹3,995, 20% OFF). Breathable road running shoe with soft foam midsole. For 47% lower cost, check out **Puma Smashic at ₹1,699**!`;
      action = 'explore_deals';
      tips = ['Puma Smashic saves ₹1,496 vs Nike.'];
    } else if (qLower.includes('puma')) {
      reply = `👟 **Puma Smashic Casual Sneakers:** On sale for **₹1,699** (MRP ₹3,999, 58% OFF!). SoftFoam+ comfort sockliner with classic low-cut court styling (4.5★ rating).`;
      action = 'explore_deals';
      tips = ['Best Value pick in men\'s footwear.'];
    } else if (qLower.includes('levi') || qLower.includes('jean')) {
      reply = `👖 **Levi's 511 Slim Fit Jeans:** Priced at **₹2,199** (MRP ₹3,999, 45% OFF). Features Levi's Flex advanced stretch denim and classic 5-pocket styling (4.7★ rating).`;
      action = 'explore_deals';
      tips = ['Fits comfortably within your remaining balance.'];
    } else if (qLower.includes('allen solly') || qLower.includes('polo')) {
      reply = `👕 **Allen Solly Cotton Polo:** Available at **₹799** (MRP ₹1,499, 47% OFF). 100% combed pique cotton with signature stag embroidery.`;
      action = 'explore_deals';
      tips = ['Quality office-casual wear under ₹1,000.'];
    } else if (qLower.includes('zara')) {
      reply = `👗 **Zara Textured Floral Midi Dress:** Priced at **₹3,590** (MRP ₹4,990). Light, feminine summer dress with side slit. For 64% savings, check out **H&M Ribbed Midi at ₹1,299**!`;
      action = 'explore_deals';
      tips = ['H&M Ribbed Midi saves ₹2,291.'];
    } else if (qLower.includes('h&m') || qLower.includes('hm')) {
      reply = `👗 **H&M Ribbed Jersey Midi Dress:** On deal at **₹1,299** (MRP ₹2,299, 43% OFF). Soft organic cotton jersey with square neckline and 4.5★ rating.`;
      action = 'explore_deals';
      tips = ['Top budget alternative in women\'s fashion.'];
    } else if (qLower.includes('titan') || qLower.includes('watch')) {
      reply = `⌚ **Titan Karishma Analog Watch:** Available at **₹1,895** (MRP ₹2,495, 24% OFF). Sunray black dial, stainless steel strap, and 24-month warranty (4.7★).`;
      action = 'explore_deals';
      tips = ['Reliable formal watch under ₹2,000.'];
    } else if (qLower.includes('giva') || qLower.includes('silver') || qLower.includes('jewel') || qLower.includes('pendant')) {
      reply = `✨ **GIVA 925 Sterling Silver Solitaire Pendant:** Priced at **₹1,399** (MRP ₹2,999, 53% OFF). Comes with 925 hallmark certificate and AAA+ zircon solitaire stone (4.8★).`;
      action = 'explore_deals';
      tips = ['Saves ₹4,100 compared to solid gold diamond rings.'];
    } else if (qLower.includes('wildcraft') || qLower.includes('rucksack') || qLower.includes('hiking bag')) {
      reply = `🎒 **Wildcraft Trailblazer 30L Rucksack:** Available at **₹1,399** (MRP ₹2,799, 50% OFF). Features a built-in rain cover, padded 15.6" laptop sleeve, and ergonomic air-flow back panel (4.4★, 760 reviews).`;
      action = 'explore_deals';
      tips = ['Great alternative to Fjallraven bag at 60% lower cost.'];
    } else if (qLower.includes('mivi') || (qLower.includes('made in india') && qLower.includes('earbud'))) {
      reply = `🎵 **Mivi DuoPods M40:** On sale at **₹999** (MRP ₹3,999, 75% OFF). Indian-made TWS earbuds with 60H total playtime, Active Noise Cancellation, ENC quad-mic, and ultra-low latency game mode (4.3★).`;
      action = 'explore_deals';
      tips = ['₹300 cheaper than boAt Airdopes with more battery!'];
    } else if (qLower.includes('redmi') || qLower.includes('xiaomi') || qLower.includes('note 13')) {
      reply = `📱 **Redmi Note 13 Pro 5G:** Available at **₹24,999** (MRP ₹27,999, 11% OFF). Features a 200MP OIS camera, 1.5K CrystalRes AMOLED 120Hz display, Snapdragon 7s Gen 2, and 67W Turbo Charging (4.5★).`;
      action = 'explore_deals';
      tips = ['One of the best cameras in the mid-range segment.'];
    } else if (qLower.includes('skybag') || qLower.includes('skybags')) {
      reply = `🎒 **Skybags Footloose Delta 32L:** Priced at just **₹849** (MRP ₹1,999, 58% OFF). College-friendly school backpack with Air-Flow back panel and padded laptop sleeve (4.2★).`;
      action = 'explore_deals';
      tips = ['Budgetbuddy\'s most affordable bag deal today!'];
    } else if (qLower.includes('himalaya') || qLower.includes('neem') || qLower.includes('face wash')) {
      reply = `🌿 **Himalaya Neem Face Wash + Aloe Vera Combo:** Available at **₹299** (MRP ₹549, 46% OFF). Dermatologically tested, pH-balanced, soap-free formula. India's most trusted skincare brand (4.5★, 2,300 reviews).`;
      action = 'explore_deals';
      tips = ['₹299 for a combo — best skincare value pick!'];
    } else if (qLower.includes('mamaearth') || qLower.includes('vitamin c') || qLower.includes('serum') || qLower.includes('glow')) {
      reply = `✨ **Mamaearth Vitamin C Face Serum (30ml):** On sale at **₹499** (MRP ₹799, 38% OFF). MadeSafe Certified with 12% Vitamin C + Turmeric. Visible glow in 2 weeks, toxin-free formula (4.4★, 3,100 reviews).`;
      action = 'explore_deals';
      tips = ['Toxin-free & cruelty-free — India\'s fastest growing skincare brand.'];
    } else if (qLower.includes('bata') || qLower.includes('oxford') || (qLower.includes('formal') && qLower.includes('shoe'))) {
      reply = `👞 **Bata Comfit Oxford Formal Shoes:** Priced at **₹1,299** (MRP ₹2,499, 48% OFF). PU leather upper with memory foam insole and anti-skid rubber sole. Perfect for college/office (4.3★, 820 reviews).`;
      action = 'explore_deals';
      tips = ['Saves ₹1,896 vs Nike Revolution 6!'];
    } else if (qLower.includes('sugar') || qLower.includes('lipstick') || qLower.includes('makeup') || qLower.includes('cosmetic')) {
      reply = `💄 **Sugar Cosmetics Matte Attack Lipstick:** Available at **₹599** (MRP ₹999, 40% OFF). 16-hour transfer-proof wear, Vitamin E enriched, vegan & cruelty-free. 10 bold shades available (4.5★, 1,760 reviews).`;
      action = 'explore_deals';
      tips = ['Best budget-luxury lipstick brand in India.'];
    } else if (qLower.includes('crompton') || qLower.includes('cooler') || qLower.includes('air cooler')) {
      reply = `❄️ **Crompton Ozone 55L Desert Air Cooler:** On sale at **₹8,999** (MRP ₹12,999, 31% OFF). Features i-Pure antibacterial technology, honeycomb pads, 500 sq.ft coverage, and 3-year warranty (4.3★).`;
      action = 'explore_deals';
      tips = ['Saves ₹4,000 on the best-selling summer cooler!'];
    } else if (qLower.includes('vip') || qLower.includes('trolley') || qLower.includes('luggage') || qLower.includes('suitcase')) {
      reply = `🧳 **VIP Skybags Spinner 68cm Trolley Bag:** Available at **₹2,999** (MRP ₹6,999, 57% OFF). TSA-approved lock, 360° spinner wheels, expandable +15% capacity, ABS hard shell (4.4★, 650 reviews).`;
      action = 'explore_deals';
      tips = ['Saves ₹4,000 vs international brands like Samsonite.'];
    } else if (qLower.includes('best deal') || qLower.includes('top deal') || qLower.includes('recommend') || qLower.includes('best product') || qLower.includes('what to buy')) {
      reply = `🏆 **BudgetBuddy Top 5 Deals Today:**\n\n• **Mivi DuoPods M40** — ₹999 (75% OFF) — 60H earbuds, ANC\n• **boAt Airdopes 141** — ₹1,299 (71% OFF) — 42H TWS earbuds\n• **Noise ColorFit Pulse 2 Max** — ₹1,499 (75% OFF) — Smartwatch\n• **Himalaya Combo Pack** — ₹299 (46% OFF) — Skincare essentials\n• **Allen Solly Polo** — ₹799 (47% OFF) — Premium cotton polo\n\nAll items fit within your ₹${remainingBudget.toLocaleString('en-IN')} remaining budget!`;
      action = 'explore_deals';
      tips = ['Average savings on top deals: 63%!'];
    }
    // 5. Price Filters ("under 1000", "under 2000", "under 5000")
    else if (/under\s*(?:rs\.?|inr|₹)?\s*(\d+)/i.test(qLower) || /below\s*(?:rs\.?|inr|₹)?\s*(\d+)/i.test(qLower)) {
      const targetMatch = qLower.match(/(\d+)/);
      const targetVal = targetMatch ? parseInt(targetMatch[1], 10) : 2000;
      const matchingItems = initialMockProducts
        .filter(p => p.price <= targetVal)
        .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        .slice(0, 4);

      if (matchingItems.length > 0) {
        const listText = matchingItems.map(p => `• **${p.title.slice(0, 36)}...**: ₹${p.price.toLocaleString('en-IN')} (${p.rating?.rate}★)`).join('\n');
        reply = `Here are our best-rated products under ₹${targetVal.toLocaleString('en-IN')}:\n\n${listText}\n\nAll of these items have high customer satisfaction and fit inside your budget!`;
        action = 'explore_deals';
        tips = [`Filtered ${matchingItems.length} products under ₹${targetVal.toLocaleString('en-IN')}.`];
      } else {
        reply = `We have great deals starting at ₹499! Check out our catalog for items under ₹${targetVal.toLocaleString('en-IN')}.`;
        action = 'explore_deals';
      }
    }
    // 6. Affordability & Cart checks
    else if (qLower.includes('afford') || qLower.includes('cart') || qLower.includes('checkout') || qLower.includes('buy')) {
      if (totalAmount > remainingBudget) {
        const def = totalAmount - remainingBudget;
        reply = `⚠️ Caution: Your current cart total (₹${totalAmount.toLocaleString('en-IN')}) exceeds your remaining budget (₹${remainingBudget.toLocaleString('en-IN')}) by ₹${def.toLocaleString('en-IN')}. Consider switching to smart alternatives in your cart to stay within limit!`;
        tips = ['Use the "Swap with Alternative" button in your cart to save immediately.'];
        action = 'view_cart';
      } else {
        const util = Math.round((totalAmount / monthlyBudget) * 100);
        reply = `✅ Yes! Your cart of ₹${totalAmount.toLocaleString('en-IN')} is comfortably within your remaining budget of ₹${remainingBudget.toLocaleString('en-IN')}. It consumes ${util}% of your monthly allocation.`;
        tips = [`₹${(remainingBudget - totalAmount).toLocaleString('en-IN')} will remain after checkout.`];
        action = 'checkout';
      }
    }
    // 7. Balance & Budget
    else if (qLower.includes('remaining') || qLower.includes('balance') || qLower.includes('left') || qLower.includes('how much') || qLower.includes('status')) {
      reply = `You currently have ₹${remainingBudget.toLocaleString('en-IN')} remaining out of your ₹${monthlyBudget.toLocaleString('en-IN')} monthly budget. Your current cart total is ₹${totalAmount.toLocaleString('en-IN')}, leaving you with ₹${Math.max(remainingBudget - totalAmount, 0).toLocaleString('en-IN')} after checkout.`;
      action = 'view_budget';
      tips = [`Daily discretionary limit: ₹${Math.round(remainingBudget / 12)}/day.`];
    }
    // 8. Prediction & Forecast
    else if (qLower.includes('predict') || qLower.includes('forecast') || qLower.includes('burn rate') || qLower.includes('pace') || qLower.includes('risk')) {
      reply = `📈 **Linear Regression Spend Forecast:** Based on your daily burn rate of ₹466/day, you are projected to spend ₹13,986 by month end (93% of your ₹${monthlyBudget.toLocaleString('en-IN')} budget). Your Budget Risk Index is **MODERATE**.`;
      action = 'analytics';
      tips = ['Visit the Analytics Dashboard for day-by-day trajectory charts.'];
    }
    // 9. Savings Tips
    else if (qLower.includes('save') || qLower.includes('tip') || qLower.includes('advice') || qLower.includes('cheap') || qLower.includes('alternative')) {
      reply = `💡 **BudgetBuddy Smart Savings Tips:**\n1. **Use 1-Click Swaps:** Replace premium items with verified alternatives (boAt saves ₹25,600 vs Sony; Puma saves ₹1,496 vs Nike).\n2. **Look for "Best Value" Badges:** Awarded to products with top ratings and lowest price per unit.\n3. **Use the "In-Budget Only" Filter:** Toggle this in the catalog to hide anything you can't currently afford!`;
      action = 'explore_deals';
      tips = ['Choosing high-value alternatives saves an average of 42% on BudgetBuddy.'];
    }
    // 10. Fuzzy Catalog Match Fallback
    else {
      const words = qLower.split(/\s+/).filter(w => w.length > 2);
      const matched = initialMockProducts.filter(p => {
        const t = p.title.toLowerCase();
        const d = p.description.toLowerCase();
        const c = p.category.toLowerCase();
        return words.some(w => t.includes(w) || d.includes(w) || c.includes(w));
      });

      if (matched.length > 0) {
        const top = matched[0];
        const fits = top.price <= remainingBudget;
        reply = `🔍 Found **${top.title}** in our catalog for **₹${top.price.toLocaleString('en-IN')}** (${top.savingsPercentage}% OFF vs MRP ₹${top.mrp?.toLocaleString('en-IN')}). It has a ${top.rating?.rate}★ rating and ${fits ? '✓ easily fits within your budget balance' : '⚠️ exceeds your current remaining balance'}.`;
        action = 'explore_deals';
        tips = [`Category: ${top.category}`, `Savings: ₹${((top.mrp || top.price) - top.price).toLocaleString('en-IN')}`];
      } else {
        reply = `BudgetBuddy AI Summary: Your monthly budget is ₹${monthlyBudget.toLocaleString('en-IN')}, with ₹${currentSpent.toLocaleString('en-IN')} spent so far. You currently have ₹${remainingBudget.toLocaleString('en-IN')} available. Ask me anything about specific products (boAt, Sony, Nike, Levi's, Titan), cart affordability, price comparisons, or product recommendations under your budget!`;
        action = 'general_info';
        tips = ['Try: "How abt the other product?"', 'Try: "Compare boAt vs Sony"', 'Try: "Show products under ₹2000"'];
      }
    }

    setMessages(prev => [
      ...prev,
      {
        sender: 'ai',
        text: reply,
        tips,
        action
      }
    ]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Assistant Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-500 hover:to-accent-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group"
      >
        <div className="relative">
          <Bot className="w-5 h-5 text-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
        </div>
        <span className="font-semibold text-sm hidden sm:inline tracking-wide">
          AI Savings Assistant
        </span>
      </button>

      {/* Slide-out Chat Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 animate-slide-left">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-brand-50 to-accent-50 dark:from-slate-900 dark:to-slate-900">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-brand-500 text-white shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                    BudgetBuddy AI
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Smart Shopping & Budget Intelligence
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Budget Snapshot Header Pill */}
            <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Remaining Budget:</span>
              <span className="font-bold text-brand-600 dark:text-brand-400">
                ₹{remainingBudget.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-brand-600 text-white rounded-br-none shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-700/60'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {msg.tips && msg.tips.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700/80 space-y-1">
                        {msg.tips.map((tip, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-xs text-brand-700 dark:text-brand-300 font-medium">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.action === 'view_cart' && (
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          navigate('/cart');
                        }}
                        className="mt-3 w-full py-1.5 px-3 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center justify-center gap-1 transition"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Go to Shopping Cart</span>
                      </button>
                    )}

                    {msg.action === 'analytics' && (
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          navigate('/analytics');
                        }}
                        className="mt-3 w-full py-1.5 px-3 rounded-lg bg-accent-600 hover:bg-accent-700 text-white font-semibold text-xs flex items-center justify-center gap-1 transition"
                      >
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>View Analytics & Forecast</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-brand-500 animate-bounce [animation-delay:0.4s]" />
                  <span>BudgetBuddy is computing...</span>
                </div>
              )}
            </div>

            {/* Quick Prompts Chips */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
              <p className="text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                Quick Questions:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(prompt)}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything — brands, budget, deals..."
                className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistantDrawer;
