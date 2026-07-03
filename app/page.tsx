"use client";

import React, { useState, useEffect } from "react";
import { 
  Home, 
  BedDouble, 
  CalendarDays, 
  Users, 
  UserSquare2, 
  CreditCard, 
  BarChart3, 
  Settings as SettingsIcon, 
  Bell, 
  Search, 
  LogOut, 
  Lock, 
  Mail, 
  Menu, 
  X,
  ChevronRight,
  HelpCircle,
  Clock,
  CheckCircle,
  Building
} from "lucide-react";

// Components
import { Button } from "./components/ui/Button";
import { Input } from "./components/ui/Input";
import { Badge } from "./components/ui/Badge";
import { Alert } from "./components/ui/Alert";
import { Card } from "./components/ui/Card";
import { BookingModal } from "./components/dashboard/BookingModal";

// Tabs
import { DashboardTab } from "./components/dashboard/DashboardTab";
import { RoomsTab } from "./components/dashboard/RoomsTab";
import { BookingsTab } from "./components/dashboard/BookingsTab";
import { GuestsTab } from "./components/dashboard/GuestsTab";
import { StaffTab } from "./components/staff/StaffTab";
import { PaymentsTab } from "./components/dashboard/PaymentsTab";
import { ReportsTab } from "./components/dashboard/ReportsTab";
import { SettingsTab } from "./components/dashboard/SettingsTab";

// Data
import { 
  initialRooms, 
  initialBookings, 
  initialGuests, 
  initialStaff, 
  initialPayments, 
  initialActivityLogs,
  Room,
  Booking,
  Guest,
  Staff,
  Payment,
  ActivityLog
} from "./utils/mockData";

export default function HomeDashboard() {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState("manager@ssvilla.com");
  const [loginPassword, setLoginPassword] = useState("admin123");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // General configuration
  const [hotelName, setHotelName] = useState("SS Villa");

  // Stateful DB State
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [logs, setLogs] = useState<ActivityLog[]>(initialActivityLogs);

  // Navigation State
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Modals & Popovers States
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [prefilledRoomNumber, setPrefilledRoomNumber] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: "n1", text: "Room 103 status changed to Cleaning", time: "5m ago", read: false },
    { id: "n2", text: "New Booking B-8321 check-in complete", time: "1h ago", read: true },
    { id: "n3", text: "Elena Rostova checked in for Morning shift", time: "2h ago", read: true }
  ]);

  // Global search bar state
  const [globalSearch, setGlobalSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Sync tab status with URL Search Param for routing simulation
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab && ["dashboard", "rooms", "bookings", "guests", "staff", "payments", "reports", "settings"].includes(tab)) {
        setActiveTab(tab);
      }
    }
  }, []);

  const navigateToTab = (tab: string) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.pushState({}, "", url.toString());
    }
  };

  // Log Helper
  const writeActivityLog = (action: string, category: ActivityLog["category"], severity: ActivityLog["severity"] = "info") => {
    const time = new Date();
    const timestampStr = `${time.getFullYear()}-${String(time.getMonth() + 1).padStart(2, "0")}-${String(time.getDate()).padStart(2, "0")} ${String(time.getHours()).padStart(2, "0")}:${String(time.getMinutes()).padStart(2, "0")}:${String(time.getSeconds()).padStart(2, "0")}`;
    
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: timestampStr,
      action,
      category,
      severity
    };

    setLogs(prev => [newLog, ...prev]);

    // Push standard notification
    const newNotification = {
      id: `n-${Date.now()}`,
      text: action,
      time: "Just now",
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Operations Handlers
  const handleUpdateRoomStatus = (roomNumber: string, status: Room["status"]) => {
    setRooms(prev => prev.map(r => r.number === roomNumber ? { ...r, status } : r));
    writeActivityLog(`Room ${roomNumber} status changed to ${status}`, "Room", status === "Cleaning" ? "warning" : "info");
  };

  const handleUpdateBookingStatus = (bookingId: string, status: Booking["status"]) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    writeActivityLog(`Booking ${bookingId} status updated to ${status}`, "Booking", status === "Cancelled" ? "danger" : "success");
  };

  const handleUpdatePaymentStatus = (paymentId: string, status: Payment["status"]) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status } : p));
    writeActivityLog(`Payment reference ${paymentId} marked as ${status}`, "Payment", status === "Paid" ? "success" : "danger");
  };

  const handleAddRoom = (newRoom: Room) => {
    setRooms(prev => [...prev, newRoom]);
    writeActivityLog(`New Room ${newRoom.number} registered into system inventory`, "Room", "success");
  };

  const handleAddGuest = (newGuest: Guest) => {
    setGuests(prev => [...prev, newGuest]);
    writeActivityLog(`Guest profile created for ${newGuest.name}`, "Guest", "info");
  };

  const handleAddStaff = (newMember: Staff) => {
    setStaff(prev => [...prev, newMember]);
    writeActivityLog(`Employee roster profile registered: ${newMember.name} (${newMember.role})`, "Staff", "info");
  };

  const handleUpdateStaffStatus = (staffId: string, status: Staff["status"]) => {
    setStaff(prev => prev.map(s => s.id === staffId ? { ...s, status } : s));
    writeActivityLog(`Employee roster ID ${staffId} status updated to ${status}`, "Staff", "info");
  };

  const handleRecordPayment = (
    bookingId: string, 
    guestName: string, 
    roomNumber: string, 
    amount: number, 
    status: "Paid" | "Pending" | "Refunded"
  ) => {
    const newPayment: Payment = {
      id: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingId,
      guestName,
      roomNumber,
      amount,
      method: "Credit Card",
      status,
      date: "2026-07-03 16:00"
    };
    setPayments(prev => [newPayment, ...prev]);
    writeActivityLog(`Invoice ${newPayment.id} recorded for room ${roomNumber} (${status})`, "Payment", status === "Paid" ? "success" : "warning");
  };

  const handleCreateBooking = (bookingData: Omit<Booking, "id">) => {
    const bookingId = `B-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      id: bookingId,
      ...bookingData
    };

    // 1. Add booking record
    setBookings(prev => [newBooking, ...prev]);
    
    // 2. Set Room to Occupied or Available depending on check-in state
    setRooms(prev => prev.map(r => r.number === bookingData.roomNumber ? { ...r, status: "Occupied" } : r));

    // 3. Increment guest visits count and spending if guest profile exists, otherwise add guest
    const existingGuest = guests.find(g => g.name.toLowerCase() === bookingData.guestName.toLowerCase());
    if (existingGuest) {
      setGuests(prev => prev.map(g => g.id === existingGuest.id ? {
        ...g,
        visitsCount: g.visitsCount + 1,
        totalSpent: g.totalSpent + bookingData.totalPrice
      } : g));
    } else {
      const newGuest: Guest = {
        id: `g-${Date.now()}`,
        name: bookingData.guestName,
        email: bookingData.guestEmail,
        phone: bookingData.guestPhone,
        loyaltyTier: "Bronze",
        visitsCount: 1,
        totalSpent: bookingData.totalPrice,
        status: "Active"
      };
      setGuests(prev => [...prev, newGuest]);
    }

    // 4. Create invoice record
    const paymentId = `PAY-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: Payment = {
      id: paymentId,
      bookingId,
      guestName: bookingData.guestName,
      roomNumber: bookingData.roomNumber,
      amount: bookingData.totalPrice,
      method: "Credit Card",
      status: bookingData.paymentStatus,
      date: "2026-07-03 16:00"
    };
    setPayments(prev => [newPayment, ...prev]);

    writeActivityLog(`Booking ${bookingId} confirmed for room ${bookingData.roomNumber} (${bookingData.guestName})`, "Booking", "success");
  };

  const handleQuickCheckIn = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    handleUpdateBookingStatus(bookingId, "Checked In");
    handleUpdateRoomStatus(booking.roomNumber, "Occupied");
  };

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    setTimeout(() => {
      if (loginEmail && loginPassword) {
        setIsLoggedIn(true);
        setIsLoggingIn(false);
      } else {
        setLoginError("Please enter valid credentials.");
        setIsLoggingIn(false);
      }
    }, 1200);
  };

  // Global Search logic
  const searchResults = (() => {
    if (!globalSearch.trim()) return { rooms: [], bookings: [], guests: [] };
    const query = globalSearch.toLowerCase();
    return {
      rooms: rooms.filter(r => r.number.includes(query) || r.type.toLowerCase().includes(query)),
      bookings: bookings.filter(b => b.id.toLowerCase().includes(query) || b.guestName.toLowerCase().includes(query)),
      guests: guests.filter(g => g.name.toLowerCase().includes(query) || g.email.toLowerCase().includes(query))
    };
  })();

  const hasSearchResults = searchResults.rooms.length > 0 || searchResults.bookings.length > 0 || searchResults.guests.length > 0;

  // Render Login Layout
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen w-full bg-slate-900 flex flex-col justify-center items-center p-4 relative overflow-hidden">
        {/* Luxury subtle background circles */}
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-emerald-500/5 blur-[120px]" />
        
        <div className="w-full max-w-md space-y-8 animate-fade-in relative z-10">
          <div className="text-center space-y-3">
            <div className="inline-flex p-3.5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md mb-2 shadow-2xl">
              <Building className="w-8 h-8 text-amber-500" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-widest text-white uppercase font-sans">SS Villa</h1>
            <p className="text-sm text-slate-400">Resort & Residences Management Panel</p>
          </div>

          <Card className="glass-panel border-white/10 shadow-2xl p-8" bodyClassName="p-0">
            <h2 className="text-base font-bold text-slate-800 tracking-tight mb-6">Staff Authentication</h2>
            
            {loginError && (
              <Alert variant="error" className="mb-4">
                {loginError}
              </Alert>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <Input
                label="Company Email"
                type="email"
                required
                placeholder="receptionist@ssvilla.com"
                leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
              />
              <Input
                label="Access Password"
                type="password"
                required
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
              />
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="rounded text-primary-blue focus:ring-primary-blue bg-slate-100" defaultChecked />
                  <span>Remember Session</span>
                </label>
                <a href="#reset" className="text-amber-600 hover:text-amber-500">Forgot Code?</a>
              </div>
              <Button
                type="submit"
                variant="accent"
                className="w-full h-11 text-white font-bold"
                isLoading={isLoggingIn}
              >
                Authenticate Portal
              </Button>
            </form>
          </Card>
          
          <p className="text-center text-xs text-slate-500 font-semibold">
            System build v4.2.1 • Powered by SS Villa IT Systems
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex text-slate-800 font-sans relative antialiased">
      {/* Collapsible Sidebar */}
      <aside className={`bg-primary-navy text-slate-300 w-64 fixed h-full flex flex-col z-30 transition-transform duration-300 ease-in-out border-r border-slate-800
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Branding header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-white tracking-widest uppercase">{hotelName}</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Resort Portal</span>
            </div>
          </div>
          <button className="md:hidden p-1 rounded hover:bg-slate-800 text-slate-400" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {[
            { id: "dashboard", label: "Operations Room", icon: <Home className="w-4.5 h-4.5" /> },
            { id: "rooms", label: "Room Inventory", icon: <BedDouble className="w-4.5 h-4.5" /> },
            { id: "bookings", label: "Reservations", icon: <CalendarDays className="w-4.5 h-4.5" /> },
            { id: "guests", label: "Guest Directory", icon: <Users className="w-4.5 h-4.5" /> },
            { id: "staff", label: "Staff & Shifts", icon: <UserSquare2 className="w-4.5 h-4.5" /> },
            { id: "payments", label: "Financial Ledger", icon: <CreditCard className="w-4.5 h-4.5" /> },
            { id: "reports", label: "Executive Analytics", icon: <BarChart3 className="w-4.5 h-4.5" /> },
            { id: "settings", label: "Resort Settings", icon: <SettingsIcon className="w-4.5 h-4.5" /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => navigateToTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-semibold smooth-transition
                ${activeTab === item.id 
                  ? "bg-primary-blue text-white shadow-lg shadow-blue-500/10" 
                  : "hover:bg-slate-800 hover:text-white text-slate-400"}`}
            >
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </nav>

        {/* User context footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500 text-slate-900 flex items-center justify-center font-extrabold text-sm uppercase">
              MF
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-white truncate">Mohd Faheem</p>
              <p className="text-[10px] text-slate-500 truncate">General Manager</p>
            </div>
            <button 
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 smooth-transition"
              title="Sign Out"
              onClick={() => setIsLoggedIn(false)}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 ${sidebarOpen ? "md:pl-64" : ""}`}>
        {/* Navbar */}
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-6">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Global Search bar */}
            <div className="relative w-full max-w-md hidden md:block">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="w-4.5 h-4.5" />
              </div>
              <input
                type="text"
                placeholder="Global search rooms, guests or bookings..."
                value={globalSearch}
                onChange={e => {
                  setGlobalSearch(e.target.value);
                  setShowSearchResults(!!e.target.value);
                }}
                onFocus={() => setShowSearchResults(!!globalSearch)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-primary-blue focus:ring-2 focus:ring-blue-100/55 smooth-transition"
              />
              
              {/* Global search dropdown */}
              {showSearchResults && (
                <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-2xl z-30 max-h-80 overflow-y-auto p-2 animate-scale-in">
                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-50 text-[10px] font-bold text-slate-400 uppercase">
                    <span>Search Results</span>
                    <button onClick={() => setShowSearchResults(false)} className="hover:text-slate-600">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  {!hasSearchResults && (
                    <p className="text-xs text-slate-400 p-4 text-center">No matches found.</p>
                  )}

                  {hasSearchResults && (
                    <div className="divide-y divide-slate-50 text-xs">
                      {/* Rooms matches */}
                      {searchResults.rooms.map(r => (
                        <div 
                          key={r.id} 
                          className="p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer flex justify-between items-center"
                          onClick={() => {
                            navigateToTab("rooms");
                            setShowSearchResults(false);
                            setGlobalSearch("");
                          }}
                        >
                          <div>
                            <span className="font-bold text-slate-800">Room {r.number}</span>
                            <span className="text-[10px] text-slate-400 block">{r.type}</span>
                          </div>
                          <Badge variant={r.status === "Available" ? "success" : "neutral"}>{r.status}</Badge>
                        </div>
                      ))}

                      {/* Booking matches */}
                      {searchResults.bookings.map(b => (
                        <div 
                          key={b.id} 
                          className="p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer flex justify-between items-center"
                          onClick={() => {
                            navigateToTab("bookings");
                            setShowSearchResults(false);
                            setGlobalSearch("");
                          }}
                        >
                          <div>
                            <span className="font-bold text-slate-800">{b.guestName}</span>
                            <span className="text-[10px] text-slate-400 block">Booking {b.id} • Room {b.roomNumber}</span>
                          </div>
                          <span className="font-bold text-slate-600">{b.status}</span>
                        </div>
                      ))}

                      {/* Guest matches */}
                      {searchResults.guests.map(g => (
                        <div 
                          key={g.id} 
                          className="p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer flex justify-between items-center"
                          onClick={() => {
                            navigateToTab("guests");
                            setShowSearchResults(false);
                            setGlobalSearch("");
                          }}
                        >
                          <div>
                            <span className="font-bold text-slate-800">{g.name}</span>
                            <span className="text-[10px] text-slate-400 block">{g.email}</span>
                          </div>
                          <Badge variant="accent">{g.loyaltyTier}</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Hand Controls */}
          <div className="flex items-center gap-4">
            {/* Clock telemetry */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200/60 text-xs font-semibold text-slate-600 select-none">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Saturday, July 4, 2026</span>
            </div>

            {/* Notifications Popover */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 relative smooth-transition focus:outline-none"
              >
                <Bell className="w-5 h-5" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 rounded-xl shadow-2xl z-30 p-2 animate-scale-in">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-slate-50 text-xs font-bold text-slate-700">
                    <span>Notifications Center</span>
                    <button 
                      className="text-[10px] text-primary-blue hover:text-blue-700"
                      onClick={() => {
                        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                      }}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-slate-50 max-h-64 overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-2.5 hover:bg-slate-50 rounded-lg text-xs leading-normal flex gap-2.5 ${!n.read ? "bg-blue-50/40" : ""}`}>
                        <div className="flex-1">
                          <p className={`text-slate-700 ${!n.read ? "font-semibold" : ""}`}>{n.text}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                        </div>
                        {!n.read && (
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User widget */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary-navy text-white flex items-center justify-center font-bold text-sm">
                GM
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-xs font-bold text-slate-800 block leading-none">Faheem</span>
                <span className="text-[10px] text-slate-400 block mt-1 font-semibold leading-none">General Manager</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content canvas container */}
        <main className="flex-1 p-6 md:p-8 max-w-[1600px] w-full mx-auto">
          {activeTab === "dashboard" && (
            <DashboardTab 
              rooms={rooms}
              bookings={bookings}
              payments={payments}
              logs={logs}
              onNavigate={navigateToTab}
              onOpenBookingModal={() => setBookingModalOpen(true)}
              onUpdateRoomStatus={handleUpdateRoomStatus}
              onQuickCheckIn={handleQuickCheckIn}
            />
          )}

          {activeTab === "rooms" && (
            <RoomsTab 
              rooms={rooms}
              onUpdateRoomStatus={handleUpdateRoomStatus}
              onAddRoom={handleAddRoom}
              onOpenBookingModalWithRoom={(roomNo) => {
                setPrefilledRoomNumber(roomNo);
                setBookingModalOpen(true);
              }}
            />
          )}

          {activeTab === "bookings" && (
            <BookingsTab 
              bookings={bookings}
              rooms={rooms}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onUpdateRoomStatus={handleUpdateRoomStatus}
              onOpenBookingModal={() => {
                setPrefilledRoomNumber("");
                setBookingModalOpen(true);
              }}
              onRecordPayment={handleRecordPayment}
            />
          )}

          {activeTab === "guests" && (
            <GuestsTab 
              guests={guests}
              onAddGuest={handleAddGuest}
            />
          )}

          {activeTab === "staff" && (
            <StaffTab 
              staff={staff}
              onAddStaff={handleAddStaff}
              onUpdateStaffStatus={handleUpdateStaffStatus}
            />
          )}

          {activeTab === "payments" && (
            <PaymentsTab 
              payments={payments}
              onUpdatePaymentStatus={handleUpdatePaymentStatus}
            />
          )}

          {activeTab === "reports" && (
            <ReportsTab 
              rooms={rooms}
              bookings={bookings}
              payments={payments}
            />
          )}

          {activeTab === "settings" && (
            <SettingsTab 
              hotelName={hotelName}
              onUpdateHotelName={setHotelName}
            />
          )}
        </main>
      </div>

      {/* Booking Drawer Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => {
          setBookingModalOpen(false);
          setPrefilledRoomNumber("");
        }}
        rooms={rooms}
        onSubmit={handleCreateBooking}
        prefilledRoomNumber={prefilledRoomNumber}
      />
    </div>
  );
}
