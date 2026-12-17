import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function Home() {
  if (!supabase) {
    return (
      <main className="container">
        <section className="hero">
          <p className="muted">ONE WORLD. ONE MARKETPLACE.</p>
          <h1>Buy. Sell. Connect.</h1>
          <p className="muted">
            Discover products and connect directly with sellers around the world.
          </p>
          <a className="btn" href="/sell">
            Start selling
          </a>
        </section>

        <h2>Explore products</h2>
        <div className="grid" />
      </main>
    );
  }

  const { data } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });

  const listings = data ?? [];

  return (
    <main className="container">
      <section className="hero">
        <p className="muted">ONE WORLD. ONE MARKETPLACE.</p>
        <h1>Buy. Sell. Connect.</h1>
        <p className="muted">
          Discover products and connect directly with sellers around the world.
        </p>
        <a className="btn" href="/sell">
          Start selling
        </a>
      </section>

      <h2>Explore products</h2>
      <div className="grid">
        {listings.map((p: any) => (
          <ProductCard
            key={p.id}
            id={String(p.id)}
            title={p.title}
            price={`${p.price} ${p.currency ?? "TND"}`}
            country={p.country}
            emoji="🛍️"
          />
        ))}
      </div>
    </main>
  );
}
