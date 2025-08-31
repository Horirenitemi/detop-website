"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Logout() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear tokens or user data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to sign-in page
    router.push("/");
  };

  return (
    <Button
      variant="destructive"
      className="w-full mt-4"
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
}
