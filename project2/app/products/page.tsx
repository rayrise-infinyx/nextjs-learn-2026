// app/products/page.tsx
import { Suspense } from "react";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
};

// Skeleton Loader for streaming
function ProductSkeleton() {
  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm m-4 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="h-6 w-16 bg-gray-200 rounded"></div>
        <div className="h-8 w-24 bg-gray-200 rounded"></div>
      </div>
    </article>
  );
}

// Single product card
async function ProductCard({ product }: { product: Product }) {
  // Simulate slower fetch for streaming demo (optional)
  // await new Promise((r) => setTimeout(r, 500));
  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg m-4">
      <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">{product.title}</h2>
      <p className="mt-2 text-sm text-gray-600 line-clamp-3">{product.description}</p>
      <div className="mt-auto flex items-center justify-between pt-4">
        <span className="text-xl font-bold text-emerald-600">₹{product.price}</span>
        <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 active:scale-95">
          Buy Now
        </button>
      </div>
    </article>
  );
}

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  console.log("Fetching products at", new Date().toISOString());
  const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
  const products: Product[] = await res.json();

  return (
    <>
      <h1 className="text-5xl font-bold p-8">
        Products <span className="text-sm font-normal">({new Date().toLocaleTimeString()})</span>
      </h1>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Suspense>
    </>
  );
}
