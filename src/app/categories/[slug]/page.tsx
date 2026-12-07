import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import {
  categories,
  getProductsByCategory,
  resolveCategorySlug,
} from "@/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    ...categories.map((c) => ({ slug: c.slug })),
    { slug: "cleaning-kit" },
    { slug: "duster" },
    { slug: "brushes" },
    { slug: "cloth" },
    { slug: "sponge" },
  ];
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const resolved = resolveCategorySlug(slug);
  const category = categories.find((c) => c.slug === resolved);
  if (!category) notFound();

  const list = getProductsByCategory(resolved);

  return (
    <div className="site-width py-10">
      <nav className="mb-6 text-sm text-[var(--muted)]">
        <Link href="/" className="hover:text-[var(--ink)]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--ink)]">{category.name}</span>
      </nav>

      <div className="mb-10 overflow-hidden rounded-3xl border border-black/8 bg-white">
        <div className="grid items-center gap-6 px-6 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 md:px-10 md:py-10">
          <div className="flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={category.image}
              alt={category.name}
              className="h-auto max-h-[220px] w-auto max-w-full object-contain sm:max-h-[280px] md:max-h-[320px]"
            />
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)] md:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[var(--muted)] md:text-base">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      <div className="product-grid">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
