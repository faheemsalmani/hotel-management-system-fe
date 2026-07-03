import React, { useState, useEffect } from "react";
import { PlusCircle, Calendar, User, Mail, Phone, DollarSign, FileText } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Room, Booking } from "../../utils/mockData";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  rooms: Room[];
  onSubmit: (booking: Omit<Booking, "id">) => void;
  prefilledRoomNumber?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  rooms,
  onSubmit,
  prefilledRoomNumber = "",
}) => {
  // Available rooms for booking
  const availableRooms = rooms.filter(r => r.status === "Available" || r.number === prefilledRoomNumber);

  // Form states
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [roomNumber, setRoomNumber] = useState(prefilledRoomNumber);
  const [checkIn, setCheckIn] = useState("2026-07-04");
  const [checkOut, setCheckOut] = useState("2026-07-06");
  const [paymentStatus, setPaymentStatus] = useState<Booking["paymentStatus"]>("Pending");
  const [paymentMethod, setPaymentMethod] = useState<"Credit Card" | "Bank Transfer" | "Cash" | "Apple Pay">("Credit Card");
  const [notes, setNotes] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  // Prefill when roomNumber prop changes
  useEffect(() => {
    if (prefilledRoomNumber) {
      setRoomNumber(prefilledRoomNumber);
    } else if (availableRooms.length > 0 && !roomNumber) {
      setRoomNumber(availableRooms[0].number);
    }
  }, [prefilledRoomNumber, rooms, isOpen]);

  // Calculate pricing when dates or rooms change
  useEffect(() => {
    const selectedRoom = rooms.find(r => r.number === roomNumber);
    if (!selectedRoom) {
      setTotalPrice(0);
      return;
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24))); // minimum 1 night

    if (!isNaN(diffDays)) {
      setTotalPrice(selectedRoom.price * diffDays);
    } else {
      setTotalPrice(selectedRoom.price);
    }
  }, [checkIn, checkOut, roomNumber, rooms]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !roomNumber) return;

    const selectedRoom = rooms.find(r => r.number === roomNumber);
    if (!selectedRoom) return;

    onSubmit({
      guestName,
      guestEmail,
      guestPhone,
      roomNumber,
      roomType: selectedRoom.type,
      checkIn,
      checkOut,
      status: "Confirmed",
      totalPrice,
      paymentStatus,
      notes,
    });

    // Reset Form
    setGuestName("");
    setGuestEmail("");
    setGuestPhone("");
    setNotes("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Reservation Folio"
      footer={
        <div className="flex gap-2">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" form="booking-form">
            Confirm Booking
          </Button>
        </div>
      }
    >
      <form id="booking-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Guest info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Guest Full Name"
            required
            placeholder="e.g. Brad Pitt"
            leftIcon={<User className="w-4 h-4" />}
            value={guestName}
            onChange={e => setGuestName(e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. brad@example.com"
            leftIcon={<Mail className="w-4 h-4" />}
            value={guestEmail}
            onChange={e => setGuestEmail(e.target.value)}
          />
          <Input
            label="Phone Number"
            placeholder="e.g. +1 (555) 555-5555"
            leftIcon={<Phone className="w-4 h-4" />}
            value={guestPhone}
            onChange={e => setGuestPhone(e.target.value)}
          />
        </div>

        {/* Room selection and Dates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Select Vacant Room"
            required
            value={roomNumber}
            onChange={e => setRoomNumber(e.target.value)}
            options={availableRooms.map(r => ({
              value: r.number,
              label: `Room ${r.number} - ${r.type} ($${r.price}/night)`
            }))}
            placeholder={availableRooms.length === 0 ? "No available rooms" : undefined}
          />
          <Input
            label="Check-In Date"
            type="date"
            required
            leftIcon={<Calendar className="w-4 h-4" />}
            value={checkIn}
            onChange={e => setCheckIn(e.target.value)}
          />
          <Input
            label="Check-Out Date"
            type="date"
            required
            leftIcon={<Calendar className="w-4 h-4" />}
            value={checkOut}
            onChange={e => setCheckOut(e.target.value)}
          />
        </div>

        {/* Payments details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Payment Status"
            value={paymentStatus}
            onChange={e => setPaymentStatus(e.target.value as Booking["paymentStatus"])}
            options={[
              { value: "Pending", label: "Awaiting Check-Out (Pending)" },
              { value: "Paid", label: "Paid In Advance (Deposit Capt)" }
            ]}
          />
          <Select
            label="Payment Method"
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value as any)}
            options={[
              { value: "Credit Card", label: "Credit Card" },
              { value: "Bank Transfer", label: "Bank Transfer" },
              { value: "Cash", label: "Cash" },
              { value: "Apple Pay", label: "Apple Pay" }
            ]}
          />
          {/* Dynamic calculated cost widget */}
          <div className="flex flex-col justify-end bg-slate-50 border border-slate-100 rounded-lg p-2.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Calculated Total</span>
            <div className="flex items-center text-primary-navy font-extrabold text-lg mt-0.5">
              <DollarSign className="w-4 h-4 text-slate-400" />
              <span>{totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Booking details */}
        <Input
          label="Internal Reservation Notes"
          placeholder="Special requests, dietary restrictions, airport shuttle arrangements, etc."
          leftIcon={<FileText className="w-4 h-4" />}
          value={notes}
          onChange={e => setNotes(e.target.value)}
        />
      </form>
    </Modal>
  );
};
