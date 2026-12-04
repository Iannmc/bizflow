
"use client";

import {
  AreaChart,
  Area,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Download,
  CreditCard,
  Wallet,
  ShoppingBag,
  CheckCircle2,
  Clock3,
  MoreHorizontal,
} from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";

const hourlyData = [
  { time: "08 AM", sales: 12000, transactions: 18 },
  { time: "09 AM", sales: 18000, transactions: 25 },
  { time: "10 AM", sales: 15000, transactions: 22 },
  { time: "11 AM", sales: 28000, transactions: 38 },
  { time: "12 PM", sales: 22000, transactions: 31 },
  { time: "01 PM", sales: 35000, transactions: 46 },
  { time: "02 PM", sales: 29000, transactions: 39 },
  { time: "03 PM", sales: 42000, transactions: 54 },
  { time: "04 PM", sales: 38000, transactions: 49 },
  { time: "05 PM", sales: 52000, transactions: 68 },
  { time: "06 PM", sales: 45000, transactions: 59 },
  { time: "07 PM", sales: 61000, transactions: 76 },
];

const revenueData = [
  { month: "Jan", revenue: 45000, previous: 35000 },
  { month: "Feb", revenue: 62000, previous: 42000 },
  { month: "Mar", revenue: 54000, previous: 48000 },
  { month: "Apr", revenue: 78000, previous: 55000 },
  { month: "May", revenue: 68000, previous: 59000 },
  { month: "Jun", revenue: 95000, previous: 70000 },
  { month: "Jul", revenue: 82000, previous: 75000 },
  { month: "Aug", revenue: 110000, previous: 85000 },
];

const transactions = [
  {
    id: "#TRX-2081",
    customer: "Sarah Johnson",
    initials: "SJ",
    product: "Premium Subscription",
    date: "26 Nov, 2026",
    amount: "KSh 12,500",
    status: "Completed",
  },
  {
    id: "#TRX-2080",
    customer: "Michael Smith",
    initials: "MS",
    product: "Business Package",
    date: "26 Nov, 2026",
    amount: "KSh 8,000",
    status: "Pending",
  },
  {
    id: "#TRX-2079",
    customer: "Grace Wanjiku",
    initials: "GW",
    product: "Monthly Service",
    date: "25 Nov, 2026",
    amount: "KSh 5,500",
    status: "Completed",
  },
  {
    id: "#TRX-2078",
    customer: "David Kamau",
    initials: "DK",
    product: "Enterprise Package",
    date: "25 Nov, 2026",
    amount: "KSh 25,000",
    status: "Failed",
  },
];

function InsightCard({
  title,
  amount,
  change,
  positive,
  icon: Icon,
  description,
}: {
  title: string;
  amount: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <Icon size={21} />
        </div>
        <button className="text-gray-400 hover:text-gray-700">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-bold tracking-tight text-gray-900">
          {amount}
        </h3>

        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            positive
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {change}
        </span>
      </div>

      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#f8f9fc]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1 space-y-6 p-5 md:p-8">

          {/* PAGE HEADING */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                Dashboard Overview
              </h1>
              <p className="mt-1 text-sm text-gray-400">
                Welcome back! Here's what's happening with your business.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 shadow-sm transition hover:bg-gray-50">
              <Download size={16} />
              Export Report
            </button>
          </div>

          {/* TRANSACTION INSIGHTS */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <InsightCard
              title="Total Transactions"
              amount="2,845"
              change="+12.8%"
              positive={true}
              icon={ShoppingBag}
              description="Compared to the previous month"
            />

            <InsightCard
              title="Successful Transactions"
              amount="2,610"
              change="+8.4%"
              positive={true}
              icon={CheckCircle2}
              description="Compared to the previous month"
            />

            <InsightCard
              title="Pending Transactions"
              amount="235"
              change="-3.2%"
              positive={true}
              icon={Clock3}
              description="Compared to the previous month"
            />
          </section>

          {/* CHARTS */}
          <section className="grid gap-5 xl:grid-cols-3">

            {/* HOURLY LISTING */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-gray-900">
                    Hourly Listing
                  </h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Sales and transaction activity throughout the day
                  </p>
                </div>

                <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-500">
                  Today
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-xs">
                <span className="flex items-center gap-2 text-gray-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                  Sales
                </span>

                <span className="flex items-center gap-2 text-gray-500">
                  <span className="h-2 w-5 border-t-2 border-dotted border-green-500" />
                  Transactions
                </span>
              </div>

              <div className="mt-5 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={hourlyData}
                    margin={{ top: 10, right: 5, left: -15, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="salesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.22}
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#f1f2f6"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="time"
                      tick={{ fontSize: 11, fill: "#9ca3af" }}
                      axisLine={false}
                      tickLine={false}
                      dy={10}
                    />

                    <YAxis
                      yAxisId="sales"
                      tick={{ fontSize: 11, fill: "#9ca3af" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `${value / 1000}k`}
                    />

                    <YAxis
                      yAxisId="transactions"
                      orientation="right"
                      hide
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid #eee",
                        fontSize: 12,
                      }}
                    />

                    <Area
                      yAxisId="sales"
                      type="monotone"
                      dataKey="sales"
                      stroke="#8b5cf6"
                      strokeWidth={2.5}
                      fill="url(#salesGradient)"
                    />

                    <Line
                      yAxisId="transactions"
                      type="monotone"
                      dataKey="transactions"
                      stroke="#22c55e"
                      strokeWidth={2}
                      strokeDasharray="4 5"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* REVENUE */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-gray-900">
                    Revenue
                  </h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Monthly revenue overview
                  </p>
                </div>

                <button className="text-gray-400">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-xs text-gray-400">Total revenue</p>
                <h3 className="mt-1 text-2xl font-bold text-gray-900">
                  KSh 594,000
                </h3>
                <p className="mt-2 text-xs font-medium text-green-600">
                  +14.6% from last period
                </p>
              </div>

              <div className="mt-7 h-[205px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={revenueData}
                    margin={{ top: 5, right: 0, left: -25, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="#f1f2f6"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: "#9ca3af" }}
                    />

                    <YAxis hide />

                    <Tooltip
                      formatter={(value) => [
                        `KSh ${Number(value).toLocaleString()}`,
                        "Revenue",
                      ]}
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid #eee",
                        fontSize: 12,
                      }}
                    />

                   <Bar
                      dataKey="revenue"
                       fill="#8b5cf6"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={25}
                      />

                      <Bar
                        dataKey="previous"
                        fill="#24212e"
                        radius={[5, 5, 0, 0]}
                        maxBarSize={25}
                      />

                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-400">
                  Revenue performance
                </span>
                <span className="text-xs font-semibold text-violet-600">
                  View details
                </span>
              </div>
            </div>
          </section>

          {/* TRANSACTIONS + PAYMENT SECURITY */}
          <section className="grid gap-5 xl:grid-cols-3">

            {/* TRANSACTIONS TABLE */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <h2 className="font-bold text-gray-900">
                    Recent Transactions
                  </h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Keep track of your latest business transactions
                  </p>
                </div>

                <button className="flex items-center gap-2 text-xs font-semibold text-violet-600 hover:text-violet-800">
                  View all
                  <ArrowRight size={14} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="border-y border-gray-100 bg-gray-50/70">
                    <tr className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-4 py-4">Product</th>
                      <th className="px-4 py-4">Date</th>
                      <th className="px-4 py-4">Amount</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {transactions.map((transaction) => (
                      <tr
                        key={transaction.id}
                        className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                              {transaction.initials}
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-gray-800">
                                {transaction.customer}
                              </p>
                              <p className="mt-1 text-[10px] text-gray-400">
                                {transaction.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-xs text-gray-500">
                          {transaction.product}
                        </td>

                        <td className="px-4 py-4 text-xs text-gray-500">
                          {transaction.date}
                        </td>

                        <td className="px-4 py-4 text-xs font-semibold text-gray-800">
                          {transaction.amount}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                              transaction.status === "Completed"
                                ? "bg-green-50 text-green-600"
                                : transaction.status === "Pending"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-red-50 text-red-500"
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4">
                <p className="text-xs text-gray-400">
                  Showing 4 of 2,845 transactions
                </p>
                <button className="text-xs font-semibold text-violet-600">
                  See all transactions
                </button>
              </div>
            </div>

            {/* SECURE PAYMENT */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#201b35] p-6 text-white shadow-sm">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[30px] border-white/5" />
              <div className="absolute -bottom-20 -left-10 h-52 w-52 rounded-full border-[30px] border-white/5" />

              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                  <CreditCard size={23} />
                </div>

                <h2 className="mt-6 text-xl font-bold">
                  Secure Payment
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-300">
                  Your transactions are protected with secure payment
                  processing and advanced data encryption.
                </p>
              </div>

              <div className="relative z-10 mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-400/10 text-green-400">
                    <Wallet size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Payment protection
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Your business stays protected
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
                  <CheckCircle2 size={15} />
                  Secure transaction environment
                </div>
              </div>
            </div>
          </section>

          <footer className="pb-2 pt-2 text-center text-xs text-gray-400">
            © 2026 BizFlow. All rights reserved.
          </footer>

        </main>
      </div>
    </div>
  );
}

