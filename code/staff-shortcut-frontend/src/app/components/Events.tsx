// src/app/events/page.tsx
"use client";

import { useState } from "react";

export default function EventsPage() {
  const [events] = useState([
    {
      id: 1,
      date: "Sep 4, 2025",
      title: "Event title will be here",
      category: "Category",
      time: "12:00 PM",
    },
    {
      id: 2,
      date: "Sep 10, 2025",
      title: "Team Strategy Meeting",
      category: "Meeting",
      time: "10:00 AM",
    },
    {
      id: 3,
      date: "Sep 15, 2025",
      title: "Clinical Software Workshop",
      category: "Training",
      time: "2:00 PM",
    },
  ]);

  return (
    <div className="p-6 border rounded-lg shadow-sm bg-white">
      <h1 className="text-2xl font-bold mb-4">Events</h1>

      <div className="grid gap-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white"
          >
            <div>
              <p className="text-lg font-semibold">{event.title}</p>
              <p className="text-sm text-gray-600">
                {event.date} • {event.time}
              </p>
              <span className="text-xs text-blue-600 font-medium">
                {event.category}
              </span>
            </div>
            <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
