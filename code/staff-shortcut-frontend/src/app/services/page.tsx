"use client";

import Sidebar from "../components/Siderbar";
import Header from "../components/Header";
import Image from "next/image";
import Link from "next/link";

export default function Admin() {
  // 🔹 Data for all cards
  const softwares = [
    {
      id: "HIS 01",
      title: "HMO Process",
      description: "Click to access your Call Duty Rota",
      image: "/image/hmo.png",
      link: "https://evercareng-my.sharepoint.com/:f:/g/personal/servicedesk_evercare_ng/EjpK5wobHqtPqHKWZXAE18kB087ZAGdhS2IuZPJ2K5yQYQ?e=CMiNwh",  
    },
    {
      title: "Servicedesk",
      description: "Click to access your EHL Complaint Form",
      image: "/image/servicedesk.jpg",
      link: "https://ehln-servicedesk.evercare.ng/",
    },
    {
      title: "Cafeteria",
      description: "Click to access your EHL Consultants Directory",
      image: "/image/cafeteria.jpg",
      link: "https://cafeteria.evercare.ng/",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-6">Services Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {softwares.map((item, idx) => (
              <div
                key={idx}
                className="group perspective w-full sm:w-64 h-72 mx-auto"
              >
                <div className="relative preserve-3d w-full h-full duration-700 group-hover:rotate-y-180">
                  
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-lg flex items-center justify-center bg-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={200}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl shadow-lg bg-gray-100 p-4 flex flex-col items-center justify-center text-center">
                    <h2 className="text-lg font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-700 text-sm mb-4">{item.description}</p>
                    <Link
                      href={item.link}
                      target="_blank"
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Open
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
