import { mockProducts } from './mockStore.js';

let cachedProducts = null;
let lastFetchTime = 0;
const CACHE_TTL = 1000 * 60 * 30; // 30 minutes cache

/**
 * Fetches products from FakeStoreAPI and enriches them with INR pricing,
 * MRP, savings percentages, Best Value flags, and alternative mappings.
 */
export const fetchEnrichedProducts = async () => {
  const now = Date.now();
  if (cachedProducts && (now - lastFetchTime < CACHE_TTL)) {
    return cachedProducts;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch('https://fakestoreapi.com/products', {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`FakeStoreAPI HTTP error ${response.status}`);
    }

    const rawProducts = await response.json();

    // Map & Enrich
    const enriched = rawProducts.map(item => {
      // Find if we have custom enrichment in mockProducts
      const localMatch = mockProducts.find(p => p.id === item.id);

      const inrPrice = localMatch ? localMatch.price : Math.round(item.price * 80);
      const mrp = localMatch ? localMatch.mrp : Math.round(inrPrice * 1.4);
      const savingsPercentage = Math.round(((mrp - inrPrice) / mrp) * 100);
      const isBestValue = localMatch ? localMatch.isBestValue : (item.rating?.rate >= 4.2 && inrPrice < 2500);
      const isBudgetFriendly = inrPrice <= 1500;

      return {
        id: item.id,
        title: item.title,
        price: inrPrice,
        originalPriceUSD: item.price,
        mrp: mrp,
        description: item.description,
        category: item.category,
        image: localMatch?.image || item.image,
        rating: item.rating || { rate: 4.1, count: 120 },
        stock: localMatch?.stock || 40,
        isBestValue,
        isBudgetFriendly,
        savingsPercentage,
        alternativeFor: localMatch?.alternativeFor || [],
        aiTags: localMatch?.aiTags || [item.category, 'popular', 'trending'],
        features: localMatch?.features || ['Official warranty', 'Top customer rated', 'Fast delivery eligible']
      };
    });

    const additionalLocalProducts = mockProducts.filter(p => p.id > 20);
    const allEnriched = [...enriched, ...additionalLocalProducts];

    cachedProducts = allEnriched;
    lastFetchTime = now;
    console.log(`✅ Loaded and enriched ${allEnriched.length} products (FakeStoreAPI + Premium Brand Catalog).`);
    return allEnriched;
  } catch (err) {
    console.warn(`⚠️ FakeStoreAPI fetch notice (${err.message}). Using local high-performance catalog.`);
    cachedProducts = mockProducts;
    lastFetchTime = now;
    return mockProducts;
  }
};
