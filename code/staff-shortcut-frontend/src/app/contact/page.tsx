"use client";

import Sidebar from "../components/Siderbar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar 30% */}
      <Sidebar />

      {/* Main Content 70% */}
      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-6">Contact Us</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {/* Contact Form */}
            <form className="bg-white p-6 rounded-lg shadow-md space-y-4 border">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="Type your message..."
                  className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>

            {/* Other Contact Options */}
            <div className="flex flex-col gap-6">
              {/* Call IT */}
              <div className="bg-white shadow-md rounded-lg p-6 text-center border">
                <h2 className="text-lg font-semibold mb-2">📞 Call IT</h2>
                <p className="text-gray-600">
                  Dial <span className="font-bold">2500</span> for immediate support
                </p>
              </div>

              {/* Walk to IT Dept */}
              <div className="bg-white shadow-md rounded-lg p-6 text-center border">
                <h2 className="text-lg font-semibold mb-2">🏢 Visit IT Office</h2>
                <p className="text-gray-600">
                  Walk to <span className="font-bold">IT Department, 1st Floor, Room 1057</span>
                </p>
              </div>

             
              {/* Desktop Shortcut */}
              <div className="bg-white shadow-md rounded-lg p-6 text-center border">
                <h2 className="text-lg font-semibold mb-2">💻 Desktop Shortcut</h2>
                <p className="text-gray-600">
                  Use the Support ticketing on your desktop to{" "}
                  <a 
                    href="/support/tickets" // 🔗 change this to your actual ticketing URL
                    className="font-bold text-blue-600 hover:underline"
                  >
                    create a ticket
                  </a>
                </p>
              </div>
            </div>
          </div>
        </main>

       
      </div>
    </div>
  );
}
