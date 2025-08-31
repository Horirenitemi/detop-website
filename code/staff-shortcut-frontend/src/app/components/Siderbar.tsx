"use client";

import {
  Home,
  Activity,
  Briefcase,
  BarChart2,
  Mail,
  LogOut,
  Layers,
  HelpCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type MenuItem = {
  name: string;
  path?: string;
  icon: React.ComponentType<any>;
};

const menuItems: MenuItem[] = [
  { name: "Dashboard", path: "/dashboard", icon: Home },
  { name: "Clinical Software", path: "/clinical", icon: Activity },
  { name: "Admin Software", path: "/admin", icon: Briefcase },
  { name: "Service Software", path: "/services", icon: Layers },
  { name: "Financial Software", path: "/finance", icon: BarChart2 },
  { name: "Newsletter", path: "/newsletter", icon: Mail },
  { name: "Contact IT", path: "/contact", icon: HelpCircle },
];

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear auth/session info if needed
    console.log("Logging out...");
    router.push("/"); // redirect to sign-in page
  };

  return (
    <aside className="w-72 bg-blue-900 text-white flex flex-col p-4 justify-between h-screen">
      {/* Top section */}
      <div>
        {/* Company Logo */}
        <div className="mb-6 mt-10">
          <Link href="/dashboard">
            <img
              src="/image/evercare1.png" // replace with your logo path
              alt="Evercare Logo"
              className="w-60 mx-auto mb-10 cursor-pointer"
            />
          </Link>
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search here"
          className="mb-6 p-2 rounded-lg text-black w-full mb-10 border border-white/40"
        />

        {/* Navigation */}
        <nav>
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.path!}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <item.icon size={30} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Logout Button at bottom */}
      <div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-700 transition w-full text-left text-red-500 font-semibold"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
