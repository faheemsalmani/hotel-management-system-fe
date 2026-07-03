import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  List, 
  UserCheck, 
  LogOut, 
  XSquare,
  CheckCircle,
  Clock,
  Plus
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge, BadgeVariant } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Booking, Room } from "../../utils/mockData";

interface BookingsTabProps {
  bookings: Booking[];
  rooms: Room[];
  onUpdateBookingStatus: (bookingId: string, status: Booking["status"]) => void;
  onUpdateRoomStatus: (roomNumber: string, status: Room["status"]) => void;
  onOpenBookingModal: () => void;
  onRecordPayment: (bookingId: string, guestName: string, roomNumber: string, amount: number, paymentStatus: "Paid" | "Pending" | "Refunded") => void;
}

export const BookingsTab: React.FC<BookingsTabProps> = ({
  bookings,
  rooms,
  onUpdateBookingStatus,
  onUpdateRoomStatus,
  onOpenBookingModal,
  onRecordPayment
}) => {
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Gantt chart dates setup (July 1 to July 7, 2026)
  const ganttDates = ["2026-07-01", "2026-07-02", "2026-07-03", "2026-07-04", "2026-07-05", "2026-07-06", "2026-07-07"];

  // Filtering
  const filteredBookings = bookings.filter(b => {
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    const matchesSearch = b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.roomNumber.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: Booking["status"]): BadgeVariant => {
    switch (status) {
      case "Confirmed": return "accent";
      case "Checked In": return "success";
      case "Checked Out": return "neutral";
      case "Cancelled": return "error";
      default: return "neutral";
    }
  };

  const getPaymentStatusColor = (status: Booking["paymentStatus"]): BadgeVariant => {
    switch (status) {
      case "Paid": return "success";
      case "Pending": return "warning";
      case "Refunded": return "error";
      default: return "neutral";
    }
  };

  // Check in flow
  const handleCheckIn = (booking: Booking) => {
    // 1. Update Booking status to Checked In
    onUpdateBookingStatus(booking.id, "Checked In");
    // 2. Update Room status to Occupied
    onUpdateRoomStatus(booking.roomNumber, "Occupied");
  };

  // Check out flow
  const handleCheckOut = (booking: Booking) => {
    // 1. Update Booking status to Checked Out
    onUpdateBookingStatus(booking.id, "Checked Out");
    // 2. Update Room status to Cleaning
    onUpdateRoomStatus(booking.roomNumber, "Cleaning");
    
    // 3. Record a final paid payment if pending
    if (booking.paymentStatus === "Pending") {
      onRecordPayment(booking.id, booking.guestName, booking.roomNumber, booking.totalPrice, "Paid");
    }
  };

  // Cancel flow
  const handleCancel = (booking: Booking) => {
    // 1. Update Booking status to Cancelled
    onUpdateBookingStatus(booking.id, "Cancelled");
    // 2. Release room back to Available if room was occupied or blocked
    onUpdateRoomStatus(booking.roomNumber, "Available");
    
    // 3. Mark payment as Refunded
    if (booking.paymentStatus === "Paid") {
      onRecordPayment(booking.id, booking.guestName, booking.roomNumber, booking.totalPrice, "Refunded");
    }
  };

  // Helpers for Gantt layout: search booking for a specific room on a specific date
  const getBookingForRoomDate = (roomNo: string, dateStr: string) => {
    return bookings.find(b => 
      b.roomNumber === roomNo && 
      b.status !== "Cancelled" &&
      b.checkIn <= dateStr && 
      b.checkOut >= dateStr
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Reservations</h1>
          <p className="text-sm text-slate-500 mt-1">Track room bookings, handle guest arrivals/departures, and billing ledger</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md smooth-transition ${viewMode === "list" ? "bg-slate-100 text-primary-navy" : "text-slate-400 hover:text-slate-600"}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("calendar")}
              className={`p-1.5 rounded-md smooth-transition ${viewMode === "calendar" ? "bg-slate-100 text-primary-navy" : "text-slate-400 hover:text-slate-600"}`}
              title="Calendar Timeline"
            >
              <CalendarIcon className="w-4 h-4" />
            </button>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={onOpenBookingModal}
          >
            New Reservation
          </Button>
        </div>
      </div>

      {viewMode === "list" ? (
        <>
          {/* Search and Filters */}
          <Card bodyClassName="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {["All", "Confirmed", "Checked In", "Checked Out", "Cancelled"].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg smooth-transition border
                      ${statusFilter === st 
                        ? "bg-primary-navy text-white border-primary-navy" 
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="w-full md:w-64">
                <Input
                  placeholder="Search guest, ID or room..."
                  leftIcon={<Search className="w-4 h-4" />}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </Card>

          {/* Bookings List */}
          <Card bodyClassName="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4 pl-6">Booking ID</th>
                    <th className="p-4">Guest Details</th>
                    <th className="p-4">Room & Type</th>
                    <th className="p-4">Stay Duration</th>
                    <th className="p-4">Pricing</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredBookings.map(b => (
                    <tr key={b.id} className="hover:bg-slate-50/50 smooth-transition">
                      <td className="p-4 pl-6 font-bold text-slate-800 tracking-tight">{b.id}</td>
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{b.guestName}</span>
                          <span className="text-[10px] text-slate-400 font-medium">{b.guestEmail}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                            {b.roomNumber}
                          </span>
                          <span className="text-xs text-slate-500 font-semibold">{b.roomType}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600 font-medium">
                        <div className="flex flex-col text-xs">
                          <span>In: {b.checkIn}</span>
                          <span>Out: {b.checkOut}</span>
                        </div>
                      </td>
                      <td className="p-4 font-bold text-slate-700">${b.totalPrice}</td>
                      <td className="p-4">
                        <Badge variant={getPaymentStatusColor(b.paymentStatus)}>
                          {b.paymentStatus}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant={getStatusColor(b.status)}>
                          {b.status}
                        </Badge>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {b.status === "Confirmed" && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs py-0 px-2 text-rose-600 border-rose-100 hover:bg-rose-50 hover:border-rose-200"
                                leftIcon={<XSquare className="w-3.5 h-3.5" />}
                                onClick={() => handleCancel(b)}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="primary"
                                size="sm"
                                className="h-7 text-xs py-0 px-2"
                                leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                                onClick={() => handleCheckIn(b)}
                              >
                                Check In
                              </Button>
                            </>
                          )}
                          {b.status === "Checked In" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 text-xs py-0 px-2 text-amber-600 border-amber-100 hover:bg-amber-50 hover:border-amber-200"
                              leftIcon={<LogOut className="w-3.5 h-3.5" />}
                              onClick={() => handleCheckOut(b)}
                            >
                              Check Out
                            </Button>
                          )}
                          {(b.status === "Checked Out" || b.status === "Cancelled") && (
                            <span className="text-xs text-slate-400 font-semibold italic">Archived</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      ) : (
        /* Calendar Gantt View */
        <Card title="Room Availability Timeline" subtitle="Interactive calendar view spanning July 1 - July 7, 2026" className="overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px] border border-slate-100 rounded-lg">
              {/* Timeline Header Row */}
              <div className="grid grid-cols-8 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase tracking-wider py-3 select-none text-center">
                <div className="border-r border-slate-200/60 text-left pl-4">Room #</div>
                {ganttDates.map(date => (
                  <div key={date} className="border-r border-slate-200/60 last:border-r-0">
                    {date.substring(8)} July
                  </div>
                ))}
              </div>

              {/* Timeline Room Rows */}
              <div className="divide-y divide-slate-100">
                {rooms.map(room => (
                  <div key={room.id} className="grid grid-cols-8 items-center py-2 text-center text-xs">
                    {/* Room details cell */}
                    <div className="border-r border-slate-200/60 font-bold text-primary-navy text-left pl-4 py-1.5 flex items-center justify-between pr-2">
                      <span>Room {room.number}</span>
                      <span className="text-[9px] text-slate-400 bg-slate-100 px-1 py-0.5 rounded font-normal">{room.type.split(" ")[0]}</span>
                    </div>

                    {/* Gantt date cells */}
                    {ganttDates.map(date => {
                      const booking = getBookingForRoomDate(room.number, date);
                      
                      return (
                        <div key={date} className="border-r border-slate-200/60 last:border-r-0 h-10 flex items-center justify-center p-1 relative">
                          {booking ? (
                            <div 
                              className={`w-full h-full rounded flex items-center justify-center text-[10px] font-bold px-1 select-none overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer hover:opacity-90 smooth-transition
                                ${booking.status === "Checked In" 
                                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200" 
                                  : "bg-blue-50 text-blue-800 border border-blue-200"}`}
                              title={`${booking.guestName} (${booking.status})\n${booking.checkIn} to ${booking.checkOut}`}
                            >
                              {booking.guestName.split(" ")[0]}
                            </div>
                          ) : (
                            <div 
                              className="w-full h-full rounded border border-dashed border-slate-100 hover:bg-slate-50 hover:border-slate-200 cursor-pointer flex items-center justify-center text-[9px] text-slate-300 font-bold"
                              onClick={() => onOpenBookingModal()}
                            >
                              + Book
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-4 text-xs font-semibold text-slate-500 px-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 bg-emerald-50 border border-emerald-200 rounded block"></span>
              <span>Checked In</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 bg-blue-50 border border-blue-200 rounded block"></span>
              <span>Confirmed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 border border-dashed border-slate-200 rounded block"></span>
              <span>Vacant / Available</span>
            </div>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {filteredBookings.length === 0 && (
        <Card bodyClassName="p-12 text-center flex flex-col items-center justify-center gap-3">
          <Clock className="w-12 h-12 text-slate-300" />
          <h3 className="text-sm font-bold text-slate-700">No bookings match search</h3>
          <p className="text-xs text-slate-400">Try adjusting your filters or search keywords.</p>
          <Button variant="outline" size="sm" onClick={() => {
            setStatusFilter("All");
            setSearchQuery("");
          }}>
            Clear Search
          </Button>
        </Card>
      )}
    </div>
  );
};
