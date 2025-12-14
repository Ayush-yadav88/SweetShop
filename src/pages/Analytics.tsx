import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/layouts/DashboardLayout";

/* -------------------- DATA -------------------- */

const salesData = [
  { month: "Jan", sales: 12000, orders: 245, customers: 189 },
  { month: "Feb", sales: 19000, orders: 378, customers: 298 },
  { month: "Mar", sales: 15000, orders: 312, customers: 245 },
  { month: "Apr", sales: 25000, orders: 495, customers: 389 },
  { month: "May", sales: 22000, orders: 445, customers: 356 },
  { month: "Jun", sales: 30000, orders: 598, customers: 478 },
  { month: "Jul", sales: 28000, orders: 556, customers: 445 },
  { month: "Aug", sales: 35000, orders: 698, customers: 556 },
];

const categoryData = [
  { name: "Chocolates", value: 4500, color: "#8b5cf6" },
  { name: "Candies", value: 3200, color: "#ec4899" },
  { name: "Cookies", value: 2800, color: "#f97316" },
  { name: "Cakes", value: 2100, color: "#06b6d4" },
  { name: "Others", value: 1400, color: "#84cc16" },
];

const revenueData = [
  { day: "Mon", revenue: 4200 },
  { day: "Tue", revenue: 3800 },
  { day: "Wed", revenue: 5100 },
  { day: "Thu", revenue: 4600 },
  { day: "Fri", revenue: 6200 },
  { day: "Sat", revenue: 7800 },
  { day: "Sun", revenue: 6500 },
];

const topProducts = [
  { name: "Dark Chocolate Bar", sales: 1245, revenue: "$12,450", trend: "up", change: "+12%" },
  { name: "Strawberry Candy", sales: 1089, revenue: "$10,890", trend: "up", change: "+8%" },
  { name: "Vanilla Cookies", sales: 956, revenue: "$9,560", trend: "down", change: "-3%" },
  { name: "Red Velvet Cake", sales: 845, revenue: "$16,900", trend: "up", change: "+15%" },
  { name: "Caramel Toffee", sales: 723, revenue: "$7,230", trend: "up", change: "+5%" },
];

/* -------------------- TYPES -------------------- */

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType;
};

/* -------------------- COMPONENTS -------------------- */

const StatCard = ({ title, value, change, icon: Icon, trend }: StatCardProps) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
    <div className="flex justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${trend === "up" ? "bg-green-100" : "bg-red-100"}`}>
        <Icon className={`${trend === "up" ? "text-green-600" : "text-red-600"}`} />
      </div>
      <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
        trend === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}>
        {trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </span>
    </div>
    <p className="text-sm text-gray-600">{title}</p>
    <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
  </div>
);

/* -------------------- MAIN -------------------- */

const Analytics = () => {
  const [timeRange, setTimeRange] = useState("7days");

  return (
    <DashboardLayout title="Analytics">
      <div className="w-full space-y-8 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-xl p-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your business performance and insights</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Filter size={16} /> Filter
            </Button>
            <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <Download size={16} /> Export
            </Button>
          </div>
        </div>

        {/* TIME RANGE */}
        <div className="flex gap-2 bg-white rounded-xl p-2 w-fit shadow-sm">
          {["7days", "30days", "90days", "year"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                timeRange === range
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {range === "7days" && "Last 7 Days"}
              {range === "30days" && "Last 30 Days"}
              {range === "90days" && "Last 90 Days"}
              {range === "year" && "This Year"}
            </button>
          ))}
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Revenue" value="$45,231" change="+20%" trend="up" icon={DollarSign} />
          <StatCard title="Total Orders" value="1,245" change="+15%" trend="up" icon={ShoppingCart} />
          <StatCard title="New Customers" value="573" change="+8%" trend="up" icon={Users} />
          <StatCard title="Products Sold" value="3,892" change="-2%" trend="down" icon={Package} />
        </div>

        {/* CHART GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-fr">

          {/* SALES OVERVIEW */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border h-[420px] flex flex-col">
            <h2 className="text-xl font-bold mb-1">Sales Overview</h2>
            <p className="text-sm text-gray-600 mb-4">Monthly performance</p>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area dataKey="sales" stroke="#8b5cf6" fill="#ddd6fe" />
                  <Area dataKey="orders" stroke="#ec4899" fill="#fbcfe8" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SALES BY CATEGORY */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border h-[420px] flex flex-col">
            <h2 className="text-xl font-bold mb-1">Sales by Category</h2>
            <p className="text-sm text-gray-600 mb-4">Product distribution</p>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" innerRadius={60} outerRadius={90}>
                    {categoryData.map((c, i) => (
                      <Cell key={i} fill={c.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* WEEKLY REVENUE */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border h-[420px] flex flex-col">
            <h2 className="text-xl font-bold mb-1">Weekly Revenue</h2>
            <p className="text-sm text-gray-600 mb-4">Day-by-day breakdown</p>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CUSTOMER GROWTH */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border h-[420px] flex flex-col">
            <h2 className="text-xl font-bold mb-1">Customer Growth</h2>
            <p className="text-sm text-gray-600 mb-4">New customers over time</p>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="customers" stroke="#f97316" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* TOP PRODUCTS */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border">
          <h2 className="text-xl font-bold mb-4">Top Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topProducts.map((p, i) => (
              <div key={i} className="flex justify-between p-4 bg-purple-50 rounded-xl">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-600">{p.sales} sold</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{p.revenue}</p>
                  <p className={`text-sm ${p.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {p.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Analytics;
