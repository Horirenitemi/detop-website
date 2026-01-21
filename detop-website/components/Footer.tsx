export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center p-6 mt-10">
      <p>© {new Date().getFullYear()} Detop Exclusive Enterprise</p>
      <p>Wholesale & Retail Biscuit Supplier</p>
      <a
    href="https://app.detop.ng"
    target="_blank"
    className="text-blue-400 hover:underline mt-2 block"
  >
    Staff Login
  </a>
    </footer>
  );
}
