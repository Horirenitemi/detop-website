import CTA from "./CTA";

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Wholesale & Retail Biscuit Supplier in Nigeria
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Detop Exclusive Enterprise supplies quality biscuits in wholesale
          and retail quantities to retailers, supermarkets, and individual
          customers across Nigeria.
        </p>

        <CTA />
      </div>
    </section>
  );
}
