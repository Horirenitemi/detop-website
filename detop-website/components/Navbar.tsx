import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-blue-900 text-white">
      <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">Detop Exclusive Enterprise</h1>

        <nav className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
          <Link href="/wholesale">Wholesale</Link>
          <Link href="/retail">Retail</Link>
          <Link href="/contact">Contact</Link>
          <a href="https://app.detop.ng" target="_blank">
            Staff Login
          </a>
        </nav>
      </div>
    </header>
  );
}
