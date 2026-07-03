import React, { useState } from "react";
import { 
  TrendingUp, 
  Calendar, 
  UserCheck, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  PlusCircle, 
  CheckCircle,
  FileText,
  DollarSign
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Room, Booking, Payment, ActivityLog } from "../../utils/mockData";

interface DashboardTabProps {
  rooms: Room[];
  bookings: Booking[];
  payments: Payment[];
  logs: ActivityLog[];
  onNavigate: (tab: string) => void;
  onOpenBookingModal: () => void;
  onUpdateRoomStatus: (roomNumber: string, status: Room["status"]) => void;
  onQuickCheckIn: (bookingId: string) => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  rooms,
  bookings,
  payments,
  logs,
  onNavigate,
  onOpenBookingModal,
  onUpdateRoomStatus,
  onQuickCheckIn,
}) => {
  // Calculations
  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter(r => r.status === "Occupied").length;
  const cleaningRooms = rooms.filter(r => r.status === "Cleaning").length;
  const availableRooms = rooms.filter(r => r.status === "Available").length;
  
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;
  
  const activeBookingsCount = bookings.filter(b => b.status === "Checked In" || b.status === "Confirmed").length;
  
  // Calculate today's revenue from payments dated today (July 3, 2026 or latest dates in dataset)
  const todayStr = "2026-07-03";
  const revenueToday = payments
    .filter(p => p.date.startsWith(todayStr) && p.status === "Paid")
    .reduce((sum, p) => sum + p.amount, 0);

  // Housekeeping alert list (rooms that are dirty or occupied)
  const dirtyRooms = rooms.filter(r => r.status === "Cleaning");

  // Upcoming arrivals (next 3 bookings)
  const arrivalsToday = bookings
    .filter(b => b.status === "Confirmed" && b.checkIn <= todayStr)
    .slice(0, 3);

  // Departures (checking out today or yesterday)
  const departuresToday = bookings
    .filter(b => b.status === "Checked In" && b.checkOut <= todayStr)
    .slice(0, 3);

  // Category classes for audit log
  const getLogCategoryColor = (category: ActivityLog["category"]) => {
    switch (category) {
      case "Booking": return "bg-blue-50 text-blue-600 border border-blue-100";
      case "Room": return "bg-amber-50 text-amber-600 border border-amber-100";
      case "Guest": return "bg-violet-50 text-violet-600 border border-violet-100";
      case "Staff": return "bg-slate-50 text-slate-600 border border-slate-100";
      case "Payment": return "bg-emerald-50 text-emerald-600 border border-emerald-100";
      default: return "bg-slate-50 text-slate-600 border border-slate-100";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header and Welcome */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Operations Control</h1>
          <p className="text-sm text-slate-500 mt-1">Operational snapshot for SS Villa • Saturday, July 4, 2026</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            leftIcon={<Calendar className="w-4 h-4" />}
            onClick={() => onNavigate("bookings")}
          >
            Calendar
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            leftIcon={<PlusCircle className="w-4 h-4" />}
            onClick={onOpenBookingModal}
          >
            New Booking
          </Button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Occupancy Rate */}
        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Occupancy Rate</p>
            <h3 className="text-3xl font-extrabold text-primary-navy tracking-tight">{occupancyRate}%</h3>
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+4% from yesterday</span>
            </div>
          </div>
          <div className="p-3 bg-blue-50 text-primary-blue rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
        </Card>

        {/* Revenue Today */}
        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Revenue (Today)</p>
            <h3 className="text-3xl font-extrabold text-primary-navy tracking-tight">${revenueToday.toLocaleString()}</h3>
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+18% weekly average</span>
            </div>
          </div>
          <div className="p-3 bg-emerald-50 text-secondary-emerald rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
        </Card>

        {/* Rooms Available */}
        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Bookings</p>
            <h3 className="text-3xl font-extrabold text-primary-navy tracking-tight">{activeBookingsCount}</h3>
            <p className="text-xs text-slate-500 font-medium">
              {availableRooms} vacant rooms available
            </p>
          </div>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
        </Card>

        {/* Housekeeping Alert */}
        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Cleaning Queue</p>
            <h3 className="text-3xl font-extrabold text-primary-navy tracking-tight">{cleaningRooms}</h3>
            <div className="flex items-center gap-1 text-xs text-amber-600 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>Avg. turnaround: 45 min</span>
            </div>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
        </Card>
      </div>

      {/* Main Charts & Lists Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Chart Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Occupancy & Revenue Performance" subtitle="Real-time operational trend over the past week" className="h-full">
            <div className="flex flex-col gap-6">
              {/* Premium Custom SVG Graph */}
              <div className="w-full h-64 bg-slate-50/50 rounded-xl border border-slate-100 p-4 relative flex flex-col justify-between">
                {/* SVG Graph rendering */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
                  {/* Grid Lines */}
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="w-full border-t border-slate-200/60 h-px first:border-t-0" />
                  ))}
                </div>
                
                <div className="w-full h-full relative mt-4">
                  {/* Graph plot (custom responsive SVG) */}
                  <svg className="w-full h-full" viewBox="0 0 600 160" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2"/>
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Grid labels / helper lines */}
                    
                    {/* Area path */}
                    <path
                      d="M 10 130 Q 100 110, 190 60 T 370 80 T 550 40 L 550 150 L 10 150 Z"
                      fill="url(#areaGrad)"
                    />
                    
                    {/* Line path */}
                    <path
                      d="M 10 130 Q 100 110, 190 60 T 370 80 T 550 40"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Data Points */}
                    <circle cx="10" cy="130" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                    <circle cx="190" cy="60" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                    <circle cx="370" cy="80" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                    <circle cx="550" cy="40" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                  </svg>
                </div>

                {/* X Axis Labels */}
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 pt-3 border-t border-slate-100">
                  <span>Mon (45%)</span>
                  <span>Tue (52%)</span>
                  <span>Wed (68%)</span>
                  <span>Thu (62%)</span>
                  <span>Fri (78%)</span>
                  <span>Sat (84%)</span>
                  <span>Sun (90%)</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50/50 rounded-lg border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary-blue inline-block"></span>
                    <span className="text-xs font-semibold text-slate-600">Occupancy Trend</span>
                  </div>
                  <span className="text-xs font-bold text-primary-navy">+12% vs last week</span>
                </div>
                <div className="p-4 bg-slate-50/50 rounded-lg border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                    <span className="text-xs font-semibold text-slate-600">Daily Average Rate</span>
                  </div>
                  <span className="text-xs font-bold text-primary-navy">$325.50 / night</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Operations Launchpad */}
        <div className="space-y-6">
          <Card title="Quick Action Panel" subtitle="Instant tasks for receptionist and desk staff">
            <div className="flex flex-col gap-3.5">
              <Button 
                variant="primary" 
                className="w-full text-left justify-start"
                leftIcon={<PlusCircle className="w-4 h-4" />}
                onClick={onOpenBookingModal}
              >
                Create New Booking
              </Button>
              <Button 
                variant="outline" 
                className="w-full text-left justify-start"
                leftIcon={<UserCheck className="w-4 h-4" />}
                onClick={() => onNavigate("bookings")}
              >
                Manage Active Check-ins
              </Button>
              <Button 
                variant="secondary" 
                className="w-full text-left justify-start bg-slate-800"
                leftIcon={<Sparkles className="w-4 h-4" />}
                onClick={() => onNavigate("rooms")}
              >
                Update Housekeeping List
              </Button>
              <Button 
                variant="accent" 
                className="w-full text-left justify-start"
                leftIcon={<FileText className="w-4 h-4" />}
                onClick={() => onNavigate("reports")}
              >
                Download Occupancy Report
              </Button>
            </div>
          </Card>

          {/* Quick Housekeeping Alert Queue */}
          <Card 
            title={`Dirty Rooms (${dirtyRooms.length})`} 
            subtitle="Click clean icon to release room back to inventory"
          >
            {dirtyRooms.length === 0 ? (
              <div className="text-center py-6 flex flex-col items-center justify-center gap-2">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
                <p className="text-xs font-semibold text-slate-700">All rooms are perfectly clean!</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto pr-1">
                {dirtyRooms.map(room => (
                  <div key={room.id} className="py-2.5 flex items-center justify-between gap-3 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                        {room.number}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800">{room.type}</span>
                        <span className="text-[10px] text-slate-400">Floor {room.floor}</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-7 px-2.5 text-xs py-0 text-emerald-600 hover:text-emerald-700 border-emerald-100 hover:bg-emerald-50"
                      onClick={() => onUpdateRoomStatus(room.number, "Available")}
                    >
                      Cleaned
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Guest Alerts & Activity Log Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Arrivals & departures alerts */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* arrivals */}
          <Card title={`Pending Arrivals (${arrivalsToday.length})`} subtitle="Due for check-in today">
            {arrivalsToday.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">No remaining arrivals scheduled for today.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {arrivalsToday.map(b => (
                  <div key={b.id} className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{b.guestName}</span>
                      <span className="text-[10px] text-slate-400">Room {b.roomNumber} ({b.roomType})</span>
                    </div>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="px-3 py-1 text-xs"
                      onClick={() => onQuickCheckIn(b.id)}
                    >
                      Check In
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* departures */}
          <Card title={`Scheduled Departures (${departuresToday.length})`} subtitle="Check-outs due today">
            {departuresToday.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">No departures scheduled for today.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {departuresToday.map(b => (
                  <div key={b.id} className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{b.guestName}</span>
                      <span className="text-[10px] text-slate-400">Room {b.roomNumber} • Checkout {b.checkOut}</span>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="px-3 py-1 text-xs text-amber-600 border-amber-100 hover:bg-amber-50 hover:text-amber-700"
                      onClick={() => {
                        // Check out updates room status to Cleaning, and booking to Checked Out
                        onUpdateRoomStatus(b.roomNumber, "Cleaning");
                      }}
                    >
                      Check Out
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Recent logs */}
        <Card title="System Activity Log" subtitle="Real-time audit trailing" className="h-full">
          <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
            {logs.slice(0, 5).map(log => (
              <div key={log.id} className="flex gap-3 text-xs leading-relaxed">
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold h-fit select-none ${getLogCategoryColor(log.category)}`}>
                  {log.category}
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-slate-700">{log.action}</p>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-slate-300" />
                    {log.timestamp.split(" ")[1] || log.timestamp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
