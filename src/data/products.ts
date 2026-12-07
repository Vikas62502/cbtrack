import catalog from "./catalog.json";

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
};

export type Collection = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  price: number;
  compareAt: number;
  category: string;
  collection: string;
  bestseller: boolean;
  banner: boolean;
  bannerImage?: string;
  image: string;
  images: string[];
  features: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  quote: string;
};

const CLEANING_CATEGORY = "car-cleaning-accessories";
const CATEGORY_ALIASES: Record<string, string> = {
  "cleaning-kit": CLEANING_CATEGORY,
  duster: CLEANING_CATEGORY,
  brushes: CLEANING_CATEGORY,
  cloth: CLEANING_CATEGORY,
  sponge: CLEANING_CATEGORY,
};

export const categories: Category[] = catalog.categories;

export function resolveCategorySlug(slug: string) {
  return CATEGORY_ALIASES[slug] || slug;
}
export const collections: Collection[] = catalog.collections.filter(
  (collection) => collection.slug !== "home-essentials",
);
export const products: Product[] = catalog.products.filter(
  (product) =>
    product.category !== "money-box" && product.category !== "water-bag",
);
export const testimonials: Testimonial[] = catalog.testimonials;

export function getDiscountPercent(price: number, compareAt: number) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string) {
  const resolved = resolveCategorySlug(slug);
  return products.filter((p) => p.category === resolved);
}

export function searchProducts(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  );
}

/** Homepage banner slides — one per shop category. */
export function getCategoryBannerSlides() {
  return categories.map((category) => {
    const items = getProductsByCategory(category.slug);
    const fromPrice = items.reduce(
      (lowest, item) => Math.min(lowest, item.price),
      Number.POSITIVE_INFINITY,
    );
    return {
      category,
      fromPrice: Number.isFinite(fromPrice) ? fromPrice : 0,
      count: items.length,
    };
  });
}

export function getCategorySections() {
  return categories
    .map((category) => ({
      category,
      products: getProductsByCategory(category.slug),
    }))
    .filter((section) => section.products.length > 0);
}
