"use client";

type NewsItem = {
  id: number;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
};

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Evercare reaches milestone target",
    description:
      "Some description here some description here some description here some description here some description here.",
    date: "Sep 4, 2022",
    imageUrl: "/news1.png",
  },
  {
    id: 2,
    title: "Meet our heros",
    description:
      "Some description here some description here some description here some description here some description here.",
    date: "Sep 4, 2022",
    imageUrl: "/news2.png",
  },
  {
    id: 3,
    title: "Evercare performs first successful liver transplant surgery",
    description:
      "Some description here some description here some description here some description here some description here.",
    date: "Sep 4, 2022",
    imageUrl: "/news3.png",
  },
];

export default function news() {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4 border-b-2 border-red-500 inline-block">
        Company News
      </h2>
      <div className="space-y-4">
        {newsData.map((news) => (
          <div key={news.id} className="flex gap-4 border-b pb-3 last:border-none">
            <img
              src={news.imageUrl}
              alt={news.title}
              className="w-24 h-20 object-cover rounded-md"
            />
            <div className="flex flex-col">
              <h3 className="font-semibold">{news.title}</h3>
              <p className="text-sm text-gray-600">{news.description}</p>
              <span className="text-xs text-gray-400 mt-1">{news.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
