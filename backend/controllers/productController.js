import { fetchEnrichedProducts } from '../utils/fakeStoreClient.js';
import { getSimilarProducts, findSmartAlternative } from '../utils/aiEngine.js';

// @desc    Get all products with search, filter, and sorting
// @route   GET /api/products
export const getAllProducts = async (req, res, next) => {
  try {
    let products = await fetchEnrichedProducts();

    const {
      search,
      category,
      minPrice,
      maxPrice,
      minRating,
      inBudgetOnly,
      maxBudget,
      sortBy,
      bestValueOnly,
      page = 1,
      limit = 12
    } = req.query;

    // Search filter
    if (search && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      products = products.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.aiTags && p.aiTags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (category && category !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Price range filter
    if (minPrice) {
      products = products.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      products = products.filter(p => p.price <= Number(maxPrice));
    }

    // Budget ceiling filter
    if (inBudgetOnly === 'true' && maxBudget) {
      products = products.filter(p => p.price <= Number(maxBudget));
    }

    // Rating filter
    if (minRating) {
      products = products.filter(p => (p.rating?.rate || 0) >= Number(minRating));
    }

    // Best Value only filter
    if (bestValueOnly === 'true') {
      products = products.filter(p => p.isBestValue || p.savingsPercentage >= 40);
    }

    // Sorting
    if (sortBy === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      products.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    } else if (sortBy === 'savings') {
      products.sort((a, b) => (b.savingsPercentage || 0) - (a.savingsPercentage || 0));
    } else if (sortBy === 'newest') {
      products.sort((a, b) => b.id - a.id);
    }

    // Pagination
    const totalCount = products.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedProducts = products.slice(startIndex, endIndex);

    res.json({
      success: true,
      count: paginatedProducts.length,
      totalCount,
      totalPages: Math.ceil(totalCount / limitNum),
      currentPage: pageNum,
      products: paginatedProducts
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    const products = await fetchEnrichedProducts();
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${req.params.id} not found`
      });
    }

    // AI Similar Products
    const similarProducts = getSimilarProducts(product, products, 4);

    // AI Smart Alternative
    const smartAlternative = findSmartAlternative(product, products);

    res.json({
      success: true,
      product,
      aiInsights: {
        similarProducts,
        smartAlternative,
        isBestValue: product.isBestValue,
        savingsPercentage: product.savingsPercentage
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique categories
// @route   GET /api/products/categories/list
export const getCategories = async (req, res, next) => {
  try {
    const products = await fetchEnrichedProducts();
    const categoriesMap = {};

    products.forEach(p => {
      if (!categoriesMap[p.category]) {
        categoriesMap[p.category] = {
          name: p.category,
          count: 0,
          sampleImage: p.image
        };
      }
      categoriesMap[p.category].count += 1;
    });

    res.json({
      success: true,
      categories: Object.values(categoriesMap)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get top savings & featured products
// @route   GET /api/products/featured/deals
export const getFeaturedDeals = async (req, res, next) => {
  try {
    const products = await fetchEnrichedProducts();

    const bestValueDeals = products
      .filter(p => p.isBestValue)
      .slice(0, 6);

    const topBudgetFriendly = products
      .filter(p => p.isBudgetFriendly)
      .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
      .slice(0, 6);

    res.json({
      success: true,
      bestValueDeals,
      topBudgetFriendly
    });
  } catch (error) {
    next(error);
  }
};
