import { products } from "@/config/content";

export function Products() {
  return (
    <section id="produtos" className="bg-field py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Produtos</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Sistemas nossos, cada um voltado a um tipo de negócio.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {products.map((product) => (
            <article key={product.name} className="flex flex-col rounded-2xl bg-surface p-6 sm:p-8">
              <p className="font-semibold text-primary">{product.audience}</p>
              <h3 className="mt-1 text-2xl font-semibold">{product.name}</h3>
              <p className="mt-3 text-muted">{product.description}</p>
              <p className="mt-auto pt-5 text-sm text-muted">{product.platform}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
