"use client";
import Sidebar from "../components/Siderbar";
import Header from "../components/Header";
//import Footer from "../components/Footer";
import TodoList from "../components/TodoList";
import Events from "../components/Events";
import News from "../components/News";
import SoftwareUsageChart from "../components/SoftwareUsageChart";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar 30% */}
      <Sidebar />

      {/* Main Content 70% */}
      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 p-6 overflow-y-auto grid grid-cols-3 gap-6">
          {/* Left column: Todo + News */}
          <div className="col-span-2 flex flex-col gap-6">
            <TodoList />
            <News />
          </div>

          {/* Right column: Events + Chart */}
          <div className="col-span-1 flex flex-col gap-6">
            <Events />
            <SoftwareUsageChart />
          </div>
        </main>

       {/* { <Footer />} */}
      </div>
    </div>
  );
}
