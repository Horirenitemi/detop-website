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
      title: "Call Duty Rota",
      description: "Click to access your Call Duty Rota",
      image: "/image/rota.jpg",
      link: "https://evercareng-my.sharepoint.com/:x:/g/personal/ifechukwu_agubata_evercare_ng/EeQU4o8_FH9PksfyUipoDB4BX_ckyFZlH7NQMrF2ZAi8vA?rtime=WCkQlQ-I2Ug",
    },
    {
      title: "Complaint Form",
      description: "Click to access your EHL Complaint Form",
      image: "/image/complaint.png",
      link: "https://evercareng-my.sharepoint.com/:w:/g/personal/servicedesk_evercare_ng/EerFX9N1t9FJuum8jtM2Y6QB7jGtvS_vweQvYSWx_tNC2g?e=HH6FEi",
    },
    {
      title: "Consultants Directory",
      description: "Click to access your EHL Consultants Directory",
      image: "/image/consultant.png",
      link: "https://evercareng-my.sharepoint.com/:x:/g/personal/servicedesk_evercare_ng/EX8ROXoUIuBHjlkbA7Q6F2IB6DMQ2qIfP9wVZVNSAWsC_A?e=VyEIIQ",
    },
    {
      title: "Policy Documents",
      description: "Click to access your EHL Policy Documents",
      image: "/image/company policy.jpg",
      link: "https://evercareng.sharepoint.com/New%20Hospital%20Policies/Forms/AllItems.aspx",
    },
    {
      title: "Code of Conduct",
      description: "Click to access your EHLN Code Of Conduct",
      image: "/image/code.png",
      link: "https://evercareng-my.sharepoint.com/:w:/g/personal/servicedesk_evercare_ng/EUFp3sYTuX1Kgf0luRY5yLQBAAut_gN1LQAuH7UWbB8FaQ?e=cInu13",
    },
    {
      title: "Disciplinary Policy",
      description: "Click to access your EHLN Disciplinary Policy",
      image: "/image/disciplinary policy.png",
      link: "https://evercareng-my.sharepoint.com/:b:/g/personal/servicedesk_evercare_ng/EYO4KJzIpPlMlcnRKn6X_acBP98JZISSoBJnMMS9XNOZhg?e=6APYK0",
    },
    {
      title: "HR",
      description: "Click to access your EVERCARE HR",
      image: "/image/hr.png",
      link: "https://ehqf.fa.em2.oraclecloud.com/",
    },
    {
      title: "Directory",
      description: "Click to access your Evercare Directory",
      image: "/image/directory.png",
      link: "https://evercareng.sharepoint.com/Staff Extension Numbers/Home.aspx",
    },
    {
      title: "Abbreviations",
      description: "Click to access Use and Do Not Use of Abbreviations",
      image: "/image/abbreviation.png",
      link: "https://evercareng-my.sharepoint.com/:w:/g/personal/servicedesk_evercare_ng/EbndD48-XwhLoWEhlcbOoAwB5u2YllbVIg5nCqKiN4rThQ?e=ZIb3ps",
    },
    {
      title: "Language",
      description: "Click to access your Language Interpreters",
      image: "/image/language.jpg",
      link: "https://evercareng-my.sharepoint.com/:x:/g/personal/servicedesk_evercare_ng/EbBBdhvWN1JAoQhW9Cq-OLIBTVn9LMNAKmv8OM4HMUlvRQ?e=umzfwe",
    },
    {
      title: "Religious Contacts",
      description: "Click to access Religious & Sign Language Contact List",
      image: "/image/Religious.png",
      link: "https://evercareng-my.sharepoint.com/:x:/g/personal/servicedesk_evercare_ng/EWvmZ6gnU6xJvkxJ_gTWKMoBxbeyn6lKx7NyFiw8_UrsUA?e=qp1JlY",
    },
    {
      title: "Whistle Blower",
      description: "Click to access your Whistle Blower Policy",
      image: "/image/whistleblowing.png",
      link: "https://evercareng-my.sharepoint.com/:f:/g/personal/servicedesk_evercare_ng/EtWaIbHPDbRIk6Y7l8bqTUkBxmGtrnmrAcLz0WeAcxa8Cw?e=c9vzhB",
    },
    {
      title: "Safety",
      description: "Click to access your Workplace Safety",
      image: "/image/safety.jpg",
      link: "https://apps.powerapps.com/play/5069aaaf-480a-41f1-9f98-338de24f81b4?tenantId=59b78971-751e-4cd3-ba2a-5569d715dfea",
    },
    {
      title: "Handbook",
      description: "Click to access your Employee Handbook",
      image: "/image/handbook.png",
      link: "https://evercareng-my.sharepoint.com/:b:/g/personal/servicedesk_evercare_ng/EdPEJQTXs_ROqU19T3tTgS8Bg086GPmA4Kp61SElCTVd-w?e=Aakhhx",
    },
    {
      title: "Oracle Fusion",
      description: "Click to access your Oracle Fusion",
      image: "/image/Oracle Fusion1.jpg",
      link: "https://erpprd.evercaregroup.com:4443/",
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
          <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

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
