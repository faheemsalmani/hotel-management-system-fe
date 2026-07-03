import React, { useState } from "react";
import { Search, CreditCard, DollarSign, Receipt, Printer, RefreshCw, FileText, Clock } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge, BadgeVariant } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Modal } from "../ui/Modal";
import { Payment } from "../../utils/mockData";

interface PaymentsTabProps {
  payments: Payment[];
  onUpdatePaymentStatus: (paymentId: string, status: Payment["status"]) => void;
}

export const PaymentsTab: React.FC<PaymentsTabProps> = ({ 
  payments, 
  onUpdatePaymentStatus 
}) => {
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [methodFilter, setMethodFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Invoice modal state
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  // Filter lists
  const filteredPayments = payments.filter(p => {
    const matchesStatus = statusFilter === "All" || p.status === statusFilter;
    const matchesMethod = methodFilter === "All" || p.method === methodFilter;
    const matchesSearch = p.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.roomNumber.includes(searchQuery);
    return matchesStatus && matchesMethod && matchesSearch;
  });

  // Calculate totals
  const totalCollected = payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === "Pending").reduce((sum, p) => sum + p.amount, 0);
  const totalRefunded = payments.filter(p => p.status === "Refunded").reduce((sum, p) => sum + p.amount, 0);

  const getStatusBadge = (status: Payment["status"]): BadgeVariant => {
    switch (status) {
      case "Paid": return "success";
      case "Pending": return "warning";
      case "Refunded": return "error";
      default: return "neutral";
    }
  };

  const handleProcessPayment = (payment: Payment) => {
    // Settle a pending invoice
    onUpdatePaymentStatus(payment.id, "Paid");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Financial Ledger</h1>
          <p className="text-sm text-slate-500 mt-1">Audit guest invoices, track pending accounts, and monitor payment transfers</p>
        </div>
      </div>

      {/* Ledger Stats */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Settled (Paid)</p>
            <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">${totalCollected.toLocaleString()}</h3>
            <span className="text-[10px] text-emerald-600 font-semibold">Funds successfully captured</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
        </Card>

        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Outstanding (Pending)</p>
            <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">${totalPending.toLocaleString()}</h3>
            <span className="text-[10px] text-amber-600 font-semibold">Awaiting guest check-out</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
        </Card>

        <Card bodyClassName="flex items-center justify-between p-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Reversed (Refunded)</p>
            <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">${totalRefunded.toLocaleString()}</h3>
            <span className="text-[10px] text-rose-600 font-semibold">Cancellations & deposits returned</span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <RefreshCw className="w-6 h-6" />
          </div>
        </Card>
      </div>

      {/* Filters ledger */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", "Paid", "Pending", "Refunded"].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg smooth-transition border
                  ${statusFilter === st 
                    ? "bg-primary-navy text-white border-primary-navy" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                {st === "All" ? "All Receipts" : st}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="w-44">
              <Select
                value={methodFilter}
                onChange={e => setMethodFilter(e.target.value)}
                options={[
                  { value: "All", label: "All Payment Methods" },
                  { value: "Credit Card", label: "Credit Card" },
                  { value: "Bank Transfer", label: "Bank Transfer" },
                  { value: "Cash", label: "Cash" },
                  { value: "Apple Pay", label: "Apple Pay" }
                ]}
              />
            </div>
            <div className="w-64">
              <Input
                placeholder="Search guest name or receipt ID..."
                leftIcon={<Search className="w-4 h-4" />}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Ledger list */}
      <Card bodyClassName="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="p-4 pl-6">Invoice Reference</th>
                <th className="p-4">Guest</th>
                <th className="p-4">Room #</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Method</th>
                <th className="p-4">Payment Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredPayments.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 smooth-transition">
                  <td className="p-4 pl-6 font-bold text-slate-800">{p.id}</td>
                  <td className="p-4 text-slate-700 font-bold">{p.guestName}</td>
                  <td className="p-4 font-semibold text-slate-600">Room {p.roomNumber}</td>
                  <td className="p-4 font-extrabold text-slate-700">${p.amount}</td>
                  <td className="p-4 text-slate-500 font-medium">{p.method}</td>
                  <td className="p-4 text-slate-500 font-medium text-xs">{p.date}</td>
                  <td className="p-4">
                    <Badge variant={getStatusBadge(p.status)}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs py-0 px-2"
                        leftIcon={<Receipt className="w-3.5 h-3.5" />}
                        onClick={() => setSelectedPayment(p)}
                      >
                        Invoice
                      </Button>
                      {p.status === "Pending" && (
                        <Button
                          variant="primary"
                          size="sm"
                          className="h-7 text-xs py-0 px-2.5"
                          onClick={() => handleProcessPayment(p)}
                        >
                          Settle
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Invoice modal */}
      <Modal
        isOpen={selectedPayment !== null}
        onClose={() => setSelectedPayment(null)}
        title="Folio Invoice Details"
        footer={
          <div className="flex justify-between w-full">
            <Button variant="outline" onClick={() => setSelectedPayment(null)}>
              Close
            </Button>
            <Button 
              variant="primary" 
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={() => window.print()}
            >
              Print Folio
            </Button>
          </div>
        }
      >
        {selectedPayment && (
          <div className="space-y-6 select-text p-2">
            {/* Header branding */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-primary-navy">SS Villa</h2>
                <p className="text-xs text-slate-400 mt-0.5">Luxury Suites & Residences</p>
                <p className="text-[10px] text-slate-400">100 Resort Boulevard, Coastal Paradise</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Receipt Folio</span>
                <span className="text-sm font-bold text-slate-800 block mt-0.5">{selectedPayment.id}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Date: {selectedPayment.date}</span>
              </div>
            </div>

            {/* Guest & booking ref */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Billed To</span>
                <span className="font-bold text-slate-800 block mt-1">{selectedPayment.guestName}</span>
                <span className="text-slate-500 mt-0.5 block">Booking Reference: {selectedPayment.bookingId}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Room Information</span>
                <span className="font-bold text-slate-800 block mt-1">Room Number {selectedPayment.roomNumber}</span>
                <span className="text-slate-500 mt-0.5 block">Method: {selectedPayment.method}</span>
              </div>
            </div>

            {/* Line items mock table */}
            <div className="border border-slate-100 rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                    <th className="p-3 pl-4">Description</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right pr-4">Total Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 pl-4 font-semibold text-slate-700">Room Lodging Charge (Inclusive of Breakfast)</td>
                    <td className="p-3 text-center font-medium">1</td>
                    <td className="p-3 text-right pr-4 font-bold text-slate-700">${(selectedPayment.amount * 0.9).toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="p-3 pl-4 font-semibold text-slate-700">Resort Access & Service Surcharges</td>
                    <td className="p-3 text-center font-medium">1</td>
                    <td className="p-3 text-right pr-4 font-bold text-slate-700">${(selectedPayment.amount * 0.1).toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Total summary */}
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
              <div className="flex items-center gap-2">
                <Badge variant={getStatusBadge(selectedPayment.status)}>
                  {selectedPayment.status}
                </Badge>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Status</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500 font-medium block">Invoice Total</span>
                <span className="text-xl font-extrabold text-slate-900 mt-0.5 block">${selectedPayment.amount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {filteredPayments.length === 0 && (
        <Card bodyClassName="p-12 text-center flex flex-col items-center justify-center gap-3">
          <FileText className="w-12 h-12 text-slate-300" />
          <h3 className="text-sm font-bold text-slate-700">No transactions recorded</h3>
          <p className="text-xs text-slate-400">Try modifying ledger parameters or search strings.</p>
        </Card>
      )}
    </div>
  );
};
