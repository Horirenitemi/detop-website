import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const products = [
    { name: "Biscuit Carton A", description: "Wholesale carton", imageUrl: "/biscuits/product1.jpg" },
    { name: "Biscuit Pack B", description: "Retail pack", imageUrl: "/biscuits/product2.jpg" },
  ];

  return (
    <section className="max-w-6xl mx-auto p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          description={product.description}
          imageUrl={product.imageUrl}
        />
      ))}
    </section>
  );
}
