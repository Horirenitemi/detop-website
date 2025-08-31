"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Sidebar from "../components/Siderbar";
import Header from "../components/Header";
import Link from "next/link";
import Image from "next/image";

type Newsletter = {
  id: number;
  subject: string;
  content: string;
  sent_at: string;
};

export default function NewsletterPage() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    console.log("Subscribed with:", email);
    setEmail("");
    alert("Thanks for subscribing!");
  };

  // Temporary hardcoded 10 emails
  const [newsletters] = useState<Newsletter[]>([
    {
      id: 1,
      subject: "Welcome to the HR Newsletter",
      content: "This is our first official HR newsletter. Stay tuned for updates!",
      sent_at: "2025-08-20T10:00:00Z",
    },
    {
      id: 2,
      subject: "Health & Safety Training",
      content: "Mandatory safety training will be held next week. Please register.",
      sent_at: "2025-08-21T14:30:00Z",
    },
    {
      id: 3,
      subject: "New Leave Policy",
      content: "We have updated our annual leave policy effective September 1st.",
      sent_at: "2025-08-22T09:15:00Z",
    },
    {
      id: 4,
      subject: "Employee Recognition",
      content: "Congrats to our Employee of the Month: John Doe!",
      sent_at: "2025-08-23T12:00:00Z",
    },
    {
      id: 5,
      subject: "Wellness Friday",
      content: "Join us for a wellness session this Friday at 4 PM in the cafeteria.",
      sent_at: "2025-08-24T08:45:00Z",
    },
    {
      id: 6,
      subject: "HR Townhall",
      content: "We are organizing an HR Townhall to discuss upcoming changes.",
      sent_at: "2025-08-25T11:30:00Z",
    },
    {
      id: 7,
      subject: "Payroll Notice",
      content: "Salary disbursements will happen on the 28th of this month.",
      sent_at: "2025-08-25T16:10:00Z",
    },
    {
      id: 8,
      subject: "Holiday Announcement",
      content: "The office will be closed on September 1st for Labor Day.",
      sent_at: "2025-08-26T09:50:00Z",
    },
    {
      id: 9,
      subject: "Training Opportunities",
      content: "Enroll in our new leadership training programs via HR portal.",
      sent_at: "2025-08-26T15:00:00Z",
    },
    {
      id: 10,
      subject: "Important: Policy Reminder",
      content: "Please review the updated Code of Conduct document.",
      sent_at: "2025-08-27T08:20:00Z",
    },
  ]);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 p-6 overflow-y-auto space-y-8">
          {/* Subscription Section */}
          <div className="w-full bg-gray-100 rounded-xl p-6 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Clickable logo that links to dashboard */}
              <Link href="/dashboard" className="inline-block">
                <Image
                  src="/evercare-logo.png"
                  alt="Evercare Logo"
                  width={50}
                  height={50}
                  className="cursor-pointer hover:opacity-80"
                />
              </Link>

              <div>
                <h2 className="text-xl font-semibold">
                  Subscribe to our Newsletter
                </h2>
                <p className="text-gray-600 text-sm">
                  Get updates about new features and tips directly in your inbox.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex w-full md:w-auto gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-400"
              />
              <Button type="submit" variant="default">
                Subscribe
              </Button>
            </form>
          </div>

          {/* HR Emails Section */}
          <div>
            <h1 className="text-2xl font-bold mb-4">📩 HR Newsletters</h1>
            <p className="text-gray-600 mb-6">Latest 10 emails from HR</p>

            <div className="grid gap-4">
              {newsletters.map((mail) => (
                <div
                  key={mail.id}
                  className="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition"
                >
                  <h2 className="text-lg font-semibold">{mail.subject}</h2>
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(mail.sent_at).toLocaleString()}
                  </p>
                  <p className="text-gray-700">{mail.content}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
