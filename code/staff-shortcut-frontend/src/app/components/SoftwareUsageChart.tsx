"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Clinical", value: 40 },
  { name: "Finance", value: 25 },
  { name: "Admin", value: 20 },
  { name: "HR", value: 15 },
];

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626"];

export default function SoftwareUsageChart() {
  return (
    <div className="bg-white shadow rounded-lg p-4 h-[350px]">
      <h2 className="text-lg font-semibold mb-4 border-b-2 border-green-500 inline-block">
        Software Usage
      </h2>
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
