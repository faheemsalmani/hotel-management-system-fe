import React from "react";
import { TrendingUp, BarChart2, PieChart, Download, FileText, Calendar, Award } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Room, Booking, Payment } from "../../utils/mockData";

interface ReportsTabProps {
  rooms: Room[];
  bookings: Booking[];
  payments: Payment[];
}

export const ReportsTab: React.FC<ReportsTabProps> = ({ rooms, bookings, payments }) => {
  // Calculations for KPI Cards
  const totalRevenue = payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0);
  
  const occupiedCount = rooms.filter(r => r.status === "Occupied").length;
  const occupancyPercentage = rooms.length > 0 ? Math.round((occupiedCount / rooms.length) * 100) : 0;
  
  // ADR (Average Daily Rate) = Total Room Revenue / Rooms Sold
  // In our simplified mock, let's divide total revenue by count of checked-in/out bookings
  const bookingsSold = bookings.filter(b => b.status === "Checked In" || b.status === "Checked Out").length;
  const adr = bookingsSold > 0 ? Math.round(totalRevenue / bookingsSold) : 250;

  // RevPAR (Revenue Per Available Room) = Occupancy Rate * ADR
  const revPar = Math.round((occupancyPercentage / 100) * adr);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Executive Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Audit occupancy metrics, revenue yields, and seasonal booking performance reports</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            leftIcon={<Download className="w-4 h-4" />}
            onClick={() => alert("Report CSV downloaded (simulation).")}
          >
            Export CSV
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            leftIcon={<FileText className="w-4 h-4" />}
            onClick={() => alert("Full Report PDF generated (simulation).")}
          >
            Generate PDF Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card bodyClassName="p-5 flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Captured Revenue</span>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1.5">${totalRevenue.toLocaleString()}</span>
          <div className="text-[10px] text-emerald-600 font-semibold mt-2 flex items-center gap-0.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.4% vs last quarter</span>
          </div>
        </Card>

        <Card bodyClassName="p-5 flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Average Daily Rate (ADR)</span>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1.5">${adr}</span>
          <div className="text-[10px] text-emerald-600 font-semibold mt-2 flex items-center gap-0.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+4.2% yield improvement</span>
          </div>
        </Card>

        <Card bodyClassName="p-5 flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">RevPAR</span>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1.5">${revPar}</span>
          <div className="text-[10px] text-slate-500 font-semibold mt-2">
            Based on active occupancy rate
          </div>
        </Card>

        <Card bodyClassName="p-5 flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Resort Net Rating</span>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1.5">4.85 / 5.0</span>
          <div className="text-[10px] text-indigo-600 font-semibold mt-2 flex items-center gap-0.5">
            <Award className="w-3.5 h-3.5" />
            <span>Top 5% local luxury resorts</span>
          </div>
        </Card>
      </div>

      {/* Graphs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue SVG Bar Chart */}
        <Card title="Monthly Revenue Overview" subtitle="Total billing captured by month ($ in thousands)">
          <div className="h-64 bg-slate-50/50 border border-slate-100 rounded-xl p-4 flex flex-col justify-between">
            <div className="w-full h-44 relative flex items-end justify-between px-6 pt-4">
              {/* Bar 1 */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600">$18k</span>
                <div className="w-8 bg-blue-100 hover:bg-blue-200 rounded-t smooth-transition" style={{ height: "45px" }} />
                <span className="text-[10px] font-bold text-slate-400">Jan</span>
              </div>
              {/* Bar 2 */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600">$22k</span>
                <div className="w-8 bg-blue-100 hover:bg-blue-200 rounded-t smooth-transition" style={{ height: "55px" }} />
                <span className="text-[10px] font-bold text-slate-400">Feb</span>
              </div>
              {/* Bar 3 */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600">$29k</span>
                <div className="w-8 bg-blue-100 hover:bg-blue-200 rounded-t smooth-transition" style={{ height: "72px" }} />
                <span className="text-[10px] font-bold text-slate-400">Mar</span>
              </div>
              {/* Bar 4 */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600">$34k</span>
                <div className="w-8 bg-blue-200 hover:bg-blue-300 rounded-t smooth-transition" style={{ height: "85px" }} />
                <span className="text-[10px] font-bold text-slate-400">Apr</span>
              </div>
              {/* Bar 5 */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600">$48k</span>
                <div className="w-8 bg-blue-200 hover:bg-blue-300 rounded-t smooth-transition" style={{ height: "120px" }} />
                <span className="text-[10px] font-bold text-slate-400">May</span>
              </div>
              {/* Bar 6 (Current) */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-primary-blue">$56k</span>
                <div className="w-8 bg-primary-blue hover:bg-blue-700 rounded-t shadow-sm smooth-transition" style={{ height: "140px" }} />
                <span className="text-[10px] font-bold text-slate-700">Jun</span>
              </div>
            </div>
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-400 px-2 font-semibold">
              <span>YTD Total: $207,000</span>
              <span>Growth: +24% YoY</span>
            </div>
          </div>
        </Card>

        {/* Occupancy Trend Curve */}
        <Card title="Average Weekly Occupancy Trend" subtitle="Percentage room occupancy trends per quarter">
          <div className="h-64 bg-slate-50/50 border border-slate-100 rounded-xl p-4 flex flex-col justify-between">
            <div className="w-full h-44 relative pt-6 px-4">
              <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path
                  d="M 10 90 Q 120 70, 240 30 T 490 10 L 490 110 L 10 110 Z"
                  fill="url(#areaGrad2)"
                />
                <path
                  d="M 10 90 Q 120 70, 240 30 T 490 10"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="10" cy="90" r="4.5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                <circle cx="240" cy="30" r="4.5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                <circle cx="490" cy="10" r="4.5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 pt-3 border-t border-slate-100">
              <span>Q1 (42%)</span>
              <span>Q2 (65%)</span>
              <span>Q3 (74% Target)</span>
              <span>Q4 (82% Peak Forecast)</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Third Row: Pie chart and category review */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pie Chart SVG representation */}
        <Card title="Room Category Share" subtitle="Distribution of bookings by category" className="md:col-span-1">
          <div className="flex flex-col items-center justify-center gap-6 py-2">
            {/* SVG Pie Representation */}
            <div className="relative w-36 h-36">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* Deluxe: 40% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="40 60" strokeDashoffset="0" />
                {/* Superior: 30% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="30 70" strokeDashoffset="-40" />
                {/* Suites: 20% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="-70" />
                {/* Villas: 10% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#6366f1" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="-90" />
              </svg>
            </div>

            {/* Legend */}
            <div className="w-full grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600 px-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-blue-600 rounded-full block" />
                <span>Deluxe (40%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-emerald-500 rounded-full block" />
                <span>Superior (30%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-amber-500 rounded-full block" />
                <span>Suites (20%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-indigo-500 rounded-full block" />
                <span>Villas (10%)</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Room Yield Table */}
        <Card title="Room Category Performance" subtitle="Average pricing yields and room counts" className="md:col-span-2">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-3">Category</th>
                  <th className="p-3">Inventory</th>
                  <th className="p-3">Average Price</th>
                  <th className="p-3">Active Bookings</th>
                  <th className="p-3 text-right">Yield Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="p-3 font-bold text-slate-800">Deluxe Rooms</td>
                  <td className="p-3">4 rooms</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3 font-semibold">2 Active</td>
                  <td className="p-3 text-right text-emerald-600 font-bold">85%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-800">Superior Rooms</td>
                  <td className="p-3">4 rooms</td>
                  <td className="p-3 font-semibold">$150</td>
                  <td className="p-3 font-semibold">2 Active</td>
                  <td className="p-3 text-right text-emerald-600 font-bold">78%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-800">Executive Suites</td>
                  <td className="p-3">2 rooms</td>
                  <td className="p-3 font-semibold">$450</td>
                  <td className="p-3 font-semibold">1 Active</td>
                  <td className="p-3 text-right text-emerald-600 font-bold">92%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-800">Presidential Villas</td>
                  <td className="p-3">2 rooms</td>
                  <td className="p-3 font-semibold">$950</td>
                  <td className="p-3 font-semibold">1 Active</td>
                  <td className="p-3 text-right text-emerald-600 font-bold">98%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
