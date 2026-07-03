export interface Room {
  id: string;
  number: string;
  type: "Deluxe Room" | "Executive Suite" | "Presidential Villa" | "Superior Room";
  price: number;
  status: "Available" | "Occupied" | "Cleaning" | "Out of Order";
  floor: number;
  amenities: string[];
  maxGuests: number;
}

export interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomNumber: string;
  roomType: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  status: "Confirmed" | "Checked In" | "Checked Out" | "Cancelled";
  totalPrice: number;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  notes?: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyTier: "Bronze" | "Silver" | "Gold" | "Platinum";
  visitsCount: number;
  totalSpent: number;
  status: "Active" | "Inactive";
}

export interface Staff {
  id: string;
  name: string;
  role: "General Manager" | "Receptionist" | "Housekeeping" | "Maintenance" | "Chef" | "Concierge";
  email: string;
  phone: string;
  status: "On Duty" | "Off Duty" | "On Leave";
  shift: "Morning (6 AM - 2 PM)" | "Evening (2 PM - 10 PM)" | "Night (10 PM - 6 AM)";
  rating: number;
}

export interface Payment {
  id: string;
  bookingId: string;
  guestName: string;
  roomNumber: string;
  amount: number;
  method: "Credit Card" | "Bank Transfer" | "Cash" | "Apple Pay";
  status: "Paid" | "Pending" | "Refunded";
  date: string; // YYYY-MM-DD HH:MM
}

export interface ActivityLog {
  id: string;
  timestamp: string; // YYYY-MM-DD HH:MM:SS
  action: string;
  category: "Booking" | "Room" | "Guest" | "Staff" | "Payment";
  severity: "info" | "warning" | "success" | "danger";
}

// Initial mock data
export const initialRooms: Room[] = [
  { id: "r1", number: "101", type: "Superior Room", price: 150, status: "Available", floor: 1, amenities: ["WiFi", "TV", "Mini Bar", "AC"], maxGuests: 2 },
  { id: "r2", number: "102", type: "Superior Room", price: 150, status: "Occupied", floor: 1, amenities: ["WiFi", "TV", "AC"], maxGuests: 2 },
  { id: "r3", number: "103", type: "Superior Room", price: 150, status: "Cleaning", floor: 1, amenities: ["WiFi", "TV", "AC"], maxGuests: 2 },
  { id: "r4", number: "104", type: "Superior Room", price: 160, status: "Available", floor: 1, amenities: ["WiFi", "TV", "AC", "Balcony"], maxGuests: 2 },
  { id: "r5", number: "201", type: "Deluxe Room", price: 250, status: "Available", floor: 2, amenities: ["WiFi", "Smart TV", "Mini Bar", "AC", "Safe"], maxGuests: 3 },
  { id: "r6", number: "202", type: "Deluxe Room", price: 250, status: "Occupied", floor: 2, amenities: ["WiFi", "Smart TV", "Mini Bar", "AC", "Safe", "Ocean View"], maxGuests: 3 },
  { id: "r7", number: "203", type: "Deluxe Room", price: 260, status: "Cleaning", floor: 2, amenities: ["WiFi", "Smart TV", "Mini Bar", "AC", "Ocean View"], maxGuests: 3 },
  { id: "r8", number: "204", type: "Deluxe Room", price: 250, status: "Out of Order", floor: 2, amenities: ["WiFi", "Smart TV", "AC"], maxGuests: 3 },
  { id: "r9", number: "301", type: "Executive Suite", price: 450, status: "Occupied", floor: 3, amenities: ["WiFi", "Smart TV", "Living Room", "AC", "Espresso", "Bathtub"], maxGuests: 4 },
  { id: "r10", number: "302", type: "Executive Suite", price: 450, status: "Available", floor: 3, amenities: ["WiFi", "Smart TV", "Living Room", "AC", "Espresso", "Bathtub", "Ocean View"], maxGuests: 4 },
  { id: "r11", number: "401", type: "Presidential Villa", price: 950, status: "Occupied", floor: 4, amenities: ["Private Pool", "WiFi", "Home Theater", "Chef Service", "Ocean View", "Bathtub"], maxGuests: 6 },
  { id: "r12", number: "402", type: "Presidential Villa", price: 950, status: "Available", floor: 4, amenities: ["Private Pool", "WiFi", "Home Theater", "Chef Service", "Ocean View", "Bathtub", "Jacuzzi"], maxGuests: 6 }
];

export const initialBookings: Booking[] = [
  {
    id: "B-8321",
    guestName: "Alexander Wright",
    guestEmail: "alexander.w@example.com",
    guestPhone: "+1 (555) 123-4567",
    roomNumber: "401",
    roomType: "Presidential Villa",
    checkIn: "2026-07-01",
    checkOut: "2026-07-06",
    status: "Checked In",
    totalPrice: 4750,
    paymentStatus: "Paid",
    notes: "Requires private airport shuttle and late check-out options."
  },
  {
    id: "B-2931",
    guestName: "Sophia Martinez",
    guestEmail: "sophia.m@example.com",
    guestPhone: "+1 (555) 987-6543",
    roomNumber: "202",
    roomType: "Deluxe Room",
    checkIn: "2026-07-02",
    checkOut: "2026-07-05",
    status: "Checked In",
    totalPrice: 750,
    paymentStatus: "Paid",
    notes: "Celebrating 5th anniversary. Prefers extra pillows."
  },
  {
    id: "B-1039",
    guestName: "Michael Chen",
    guestEmail: "m.chen@example.com",
    guestPhone: "+1 (555) 345-6789",
    roomNumber: "301",
    roomType: "Executive Suite",
    checkIn: "2026-07-03",
    checkOut: "2026-07-08",
    status: "Checked In",
    totalPrice: 2250,
    paymentStatus: "Pending",
    notes: "Business trip. Corporate billing info attached."
  },
  {
    id: "B-4819",
    guestName: "Emma Watson",
    guestEmail: "emma.w@example.com",
    guestPhone: "+1 (555) 234-5678",
    roomNumber: "102",
    roomType: "Superior Room",
    checkIn: "2026-07-03",
    checkOut: "2026-07-04",
    status: "Checked In",
    totalPrice: 150,
    paymentStatus: "Paid"
  },
  {
    id: "B-9102",
    guestName: "David Beckham",
    guestEmail: "david.b@example.com",
    guestPhone: "+1 (555) 765-4321",
    roomNumber: "104",
    roomType: "Superior Room",
    checkIn: "2026-07-05",
    checkOut: "2026-07-10",
    status: "Confirmed",
    totalPrice: 800,
    paymentStatus: "Pending"
  },
  {
    id: "B-3841",
    guestName: "Olivia Davis",
    guestEmail: "olivia.d@example.com",
    guestPhone: "+1 (555) 876-5432",
    roomNumber: "201",
    roomType: "Deluxe Room",
    checkIn: "2026-07-06",
    checkOut: "2026-07-09",
    status: "Confirmed",
    totalPrice: 750,
    paymentStatus: "Paid"
  },
  {
    id: "B-4932",
    guestName: "James Smith",
    guestEmail: "james.s@example.com",
    guestPhone: "+1 (555) 456-7890",
    roomNumber: "302",
    roomType: "Executive Suite",
    checkIn: "2026-06-28",
    checkOut: "2026-07-03",
    status: "Checked Out",
    totalPrice: 2250,
    paymentStatus: "Paid"
  },
  {
    id: "B-2311",
    guestName: "Isabella Johnson",
    guestEmail: "isabella.j@example.com",
    guestPhone: "+1 (555) 567-8901",
    roomNumber: "101",
    roomType: "Superior Room",
    checkIn: "2026-06-29",
    checkOut: "2026-07-02",
    status: "Checked Out",
    totalPrice: 450,
    paymentStatus: "Paid"
  },
  {
    id: "B-7721",
    guestName: "Robert Downey",
    guestEmail: "robert.d@example.com",
    guestPhone: "+1 (555) 678-9012",
    roomNumber: "203",
    roomType: "Deluxe Room",
    checkIn: "2026-07-01",
    checkOut: "2026-07-02",
    status: "Cancelled",
    totalPrice: 260,
    paymentStatus: "Refunded"
  }
];

export const initialGuests: Guest[] = [
  { id: "g1", name: "Alexander Wright", email: "alexander.w@example.com", phone: "+1 (555) 123-4567", loyaltyTier: "Platinum", visitsCount: 12, totalSpent: 24500, status: "Active" },
  { id: "g2", name: "Sophia Martinez", email: "sophia.m@example.com", phone: "+1 (555) 987-6543", loyaltyTier: "Gold", visitsCount: 5, totalSpent: 4200, status: "Active" },
  { id: "g3", name: "Michael Chen", email: "m.chen@example.com", phone: "+1 (555) 345-6789", loyaltyTier: "Silver", visitsCount: 3, totalSpent: 3150, status: "Active" },
  { id: "g4", name: "Emma Watson", email: "emma.w@example.com", phone: "+1 (555) 234-5678", loyaltyTier: "Bronze", visitsCount: 1, totalSpent: 150, status: "Active" },
  { id: "g5", name: "David Beckham", email: "david.b@example.com", phone: "+1 (555) 765-4321", loyaltyTier: "Gold", visitsCount: 8, totalSpent: 9200, status: "Active" },
  { id: "g6", name: "Olivia Davis", email: "olivia.d@example.com", phone: "+1 (555) 876-5432", loyaltyTier: "Bronze", visitsCount: 2, totalSpent: 1250, status: "Active" },
  { id: "g7", name: "James Smith", email: "james.s@example.com", phone: "+1 (555) 456-7890", loyaltyTier: "Silver", visitsCount: 4, totalSpent: 4500, status: "Inactive" },
  { id: "g8", name: "Isabella Johnson", email: "isabella.j@example.com", phone: "+1 (555) 567-8901", loyaltyTier: "Bronze", visitsCount: 1, totalSpent: 450, status: "Inactive" },
  { id: "g9", name: "Robert Downey", email: "robert.d@example.com", phone: "+1 (555) 678-9012", loyaltyTier: "Platinum", visitsCount: 15, totalSpent: 38200, status: "Inactive" }
];

export const initialStaff: Staff[] = [
  { id: "s1", name: "Marcus Vance", role: "General Manager", email: "marcus.v@ssvilla.com", phone: "+1 (555) 111-2222", status: "On Duty", shift: "Morning (6 AM - 2 PM)", rating: 4.9 },
  { id: "s2", name: "Elena Rostova", role: "Receptionist", email: "elena.r@ssvilla.com", phone: "+1 (555) 222-3333", status: "On Duty", shift: "Morning (6 AM - 2 PM)", rating: 4.8 },
  { id: "s3", name: "Sarah Jenkins", role: "Housekeeping", email: "sarah.j@ssvilla.com", phone: "+1 (555) 333-4444", status: "On Duty", shift: "Morning (6 AM - 2 PM)", rating: 4.7 },
  { id: "s4", name: "Carlos Santana", role: "Maintenance", email: "carlos.s@ssvilla.com", phone: "+1 (555) 444-5555", status: "On Duty", shift: "Evening (2 PM - 10 PM)", rating: 4.6 },
  { id: "s5", name: "Pierre Dubois", role: "Chef", email: "pierre.d@ssvilla.com", phone: "+1 (555) 555-6666", status: "On Duty", shift: "Evening (2 PM - 10 PM)", rating: 4.9 },
  { id: "s6", name: "Aria Thorne", role: "Concierge", email: "aria.t@ssvilla.com", phone: "+1 (555) 666-7777", status: "Off Duty", shift: "Evening (2 PM - 10 PM)", rating: 4.9 },
  { id: "s7", name: "Jason Derulo", role: "Receptionist", email: "jason.d@ssvilla.com", phone: "+1 (555) 777-8888", status: "Off Duty", shift: "Night (10 PM - 6 AM)", rating: 4.5 },
  { id: "s8", name: "Maria Gomez", role: "Housekeeping", email: "maria.g@ssvilla.com", phone: "+1 (555) 888-9999", status: "On Leave", shift: "Night (10 PM - 6 AM)", rating: 4.4 }
];

export const initialPayments: Payment[] = [
  { id: "PAY-1001", bookingId: "B-8321", guestName: "Alexander Wright", roomNumber: "401", amount: 4750, method: "Credit Card", status: "Paid", date: "2026-07-01 14:15" },
  { id: "PAY-1002", bookingId: "B-2931", guestName: "Sophia Martinez", roomNumber: "202", amount: 750, method: "Credit Card", status: "Paid", date: "2026-07-02 11:30" },
  { id: "PAY-1003", bookingId: "B-4819", guestName: "Emma Watson", roomNumber: "102", amount: 150, method: "Cash", status: "Paid", date: "2026-07-03 09:45" },
  { id: "PAY-1004", bookingId: "B-4932", guestName: "James Smith", roomNumber: "302", amount: 2250, method: "Bank Transfer", status: "Paid", date: "2026-07-03 12:00" },
  { id: "PAY-1005", bookingId: "B-2311", guestName: "Isabella Johnson", roomNumber: "101", amount: 450, method: "Apple Pay", status: "Paid", date: "2026-07-02 10:15" },
  { id: "PAY-1006", bookingId: "B-7721", guestName: "Robert Downey", roomNumber: "203", amount: 260, method: "Credit Card", status: "Refunded", date: "2026-07-01 16:45" },
  { id: "PAY-1007", bookingId: "B-1039", guestName: "Michael Chen", roomNumber: "301", amount: 2250, method: "Credit Card", status: "Pending", date: "2026-07-03 14:00" },
  { id: "PAY-1008", bookingId: "B-9102", guestName: "David Beckham", roomNumber: "104", amount: 800, method: "Credit Card", status: "Pending", date: "2026-07-03 15:30" }
];

export const initialActivityLogs: ActivityLog[] = [
  { id: "log-1", timestamp: "2026-07-03 15:45:12", action: "Room 103 status changed to Cleaning", category: "Room", severity: "info" },
  { id: "log-2", timestamp: "2026-07-03 15:30:00", action: "Payment of $800 registered for Booking B-9102 (David Beckham) as Pending", category: "Payment", severity: "warning" },
  { id: "log-3", timestamp: "2026-07-03 14:12:05", action: "Booking B-1039 checked in: Michael Chen assigned to Room 301", category: "Booking", severity: "success" },
  { id: "log-4", timestamp: "2026-07-03 12:45:00", action: "Elena Rostova checked in for Morning shift", category: "Staff", severity: "info" },
  { id: "log-5", timestamp: "2026-07-03 11:32:19", action: "Room 202 status changed to Occupied (Sophia Martinez check-in)", category: "Room", severity: "info" },
  { id: "log-6", timestamp: "2026-07-03 09:45:22", action: "New booking B-4819 created for Emma Watson in Room 102", category: "Booking", severity: "success" },
  { id: "log-7", timestamp: "2026-07-02 18:20:00", action: "Staff Maria Gomez shift status updated to On Leave", category: "Staff", severity: "warning" },
  { id: "log-8", timestamp: "2026-07-02 10:15:30", action: "Booking B-2311 checked out: Isabella Johnson vacated Room 101", category: "Booking", severity: "success" }
];
