"use client";

import Sidebar from "../components/Siderbar";
import Header from "../components/Header";
import Image from "next/image";
import Link from "next/link";

export default function Clinical() {
  const softwares = [
    {
      title: "Clinical Documents",
      description: "Click to access your CLINICAL DOCUMENTS",
      image: "/image/clinical document.png",
      link: "https://evercareng-my.sharepoint.com/:f:/g/personal/joyce_ikechi-mark_evercare_ng/Eu_hFs5VGmlPt18VFJXaxnoBDZFx_KadcQu6xM-vVyA-tg?e=5%3ajV2b8G&at=9",
    },
    {
      title: "EHL Emergency Code",
      description: "Click to access your EHL EMERGENCY CODE",
      image: "/image/emergency.png",
      link: "https://evercareng-my.sharepoint.com/:i:/g/personal/servicedesk_evercare_ng/EcZfR1fJxUZCobqrfZrIDzsByyAnwVlT42ExA0HksQ8WnA?e=DwcwKC",
    },
    {
      title: "Medblaze QMS",
      description: "Click to access your Medblaze QMS",
      image: "/image/medblaze.png",
      link: "https://qms.evercare.ng/",
    },
    {
      title: "Laboratory SOPs",
      description: "Click to access your LABORATORY SOPs",
      image: "/image/sop.png",
      link: "https://evercareng.sharepoint.com/sites/EHLLaboratorySOP",
    },
    {
      title: "HIS-02",
      description: "Click to access your HIS-02",
      image: "/image/HIS image.png",
      link: "http://10.20.20.105:10041",
    },
    {
      title: "HIS-01",
      description: "Click to access your HIS-01",
      image: "/image/HIS image.png",
      link: "http://10.20.20.101:10031",
    },
    {
      title: "Report Application",
      description: "Click to access your Report Application",
      image: "/image/report 1.png",
      link: "http://10.20.20.105:24",
    },
    {
      title: "VueMotion",
      description: "Click to access your VueMotion",
      image: "/image/VUE.jpg",
      link: "https://vuemotion.evercare.ng",
    },
    {
      title: "Patient Portal",
      description: "Click to access your Patient Portal",
      image: "/image/patient.png",
      link: "https://myevercare.evercare.ng",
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
          <h1 className="text-2xl font-bold mb-6">Clinical Dashboard</h1>

          {/* Card Grid */}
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
