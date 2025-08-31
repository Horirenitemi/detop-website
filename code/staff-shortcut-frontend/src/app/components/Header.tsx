"use client";

import { useState, useEffect } from "react";

type User = {
  name: string;
  staffId: string;
  photoUrl?: string;
};

export default function Header() {
  // Simulated signed-in user info; replace with actual auth/user context
  const [user, setUser] = useState<User>({
    name: "Richard Steiner",
    staffId: "EHL001",
    photoUrl: "/avatar.png",
  });

  const [currentDate, setCurrentDate] = useState("");

  // Load saved photo from localStorage
  useEffect(() => {
    const savedPhoto = localStorage.getItem("userPhoto");
    if (savedPhoto) {
      setUser((prev) => ({ ...prev, photoUrl: savedPhoto }));
    }

    const now = new Date();
    const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const day = dayNames[now.getDay()];
    const month = monthNames[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    setCurrentDate(`${day}, ${month} ${date}, ${year}`);
  }, []);

  // Handle profile photo change
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const photoData = reader.result as string;
        setUser((prev) => ({ ...prev, photoUrl: photoData }));
        localStorage.setItem("userPhoto", photoData); // save to localStorage
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <div>
        <h2 className="text-lg font-semibold">Welcome</h2>
        <p className="text-sm text-gray-500">{currentDate}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="relative cursor-pointer">
            <img
              src={user.photoUrl || "/avatar.png"}
              alt="profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </label>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-gray-500">{user.staffId}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
