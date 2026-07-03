import React, { useState } from "react";
import { Search, UserPlus, Mail, Phone, Award, CreditCard, RefreshCw } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge, BadgeVariant } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Guest } from "../../utils/mockData";

interface GuestsTabProps {
  guests: Guest[];
  onAddGuest: (guest: Guest) => void;
}

export const GuestsTab: React.FC<GuestsTabProps> = ({ guests, onAddGuest }) => {
  const [tierFilter, setTierFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("" );
  
  // Form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newTier, setNewTier] = useState<Guest["loyaltyTier"]>("Bronze");

  // Filtering
  const filteredGuests = guests.filter(guest => {
    const matchesTier = tierFilter === "All" || guest.loyaltyTier === tierFilter;
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          guest.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          guest.phone.includes(searchQuery);
    return matchesTier && matchesSearch;
  });

  const getTierColor = (tier: Guest["loyaltyTier"]): BadgeVariant => {
    switch (tier) {
      case "Platinum": return "error"; // Royal Red/Rose
      case "Gold": return "warning"; // Gold/Amber
      case "Silver": return "info"; // Silver/Blue
      case "Bronze": return "neutral"; // Slate
      default: return "neutral";
    }
  };

  const handleCreateGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const guest: Guest = {
      id: `g-${Date.now()}`,
      name: newName,
      email: newEmail,
      phone: newPhone,
      loyaltyTier: newTier,
      visitsCount: 1,
      totalSpent: 0,
      status: "Active",
    };

    onAddGuest(guest);
    
    // Reset form
    setNewName("");
    setNewEmail("");
    setNewPhone("");
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Guest Profiles</h1>
          <p className="text-sm text-slate-500 mt-1">Manage guest contact cards, loyalty status, and historic transaction spend</p>
        </div>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<UserPlus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          Add Guest Profile
        </Button>
      </div>

      {/* Add Guest Form */}
      {showAddForm && (
        <Card title="Add New Guest Profile" subtitle="Register a guest profile for direct and telephone bookings">
          <form onSubmit={handleCreateGuest} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <Input
              label="Guest Full Name"
              required
              placeholder="e.g. Liam Neeson"
              value={newName}
              onChange={e => setNewName(e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. liam@example.com"
              value={newEmail}
              onChange={e => setNewEmail(e.target.value)}
            />
            <Input
              label="Phone Number"
              placeholder="e.g. +1 (555) 000-1111"
              value={newPhone}
              onChange={e => setNewPhone(e.target.value)}
            />
            <div className="flex gap-3">
              <div className="flex-1">
                <Select
                  label="Loyalty Level"
                  value={newTier}
                  onChange={e => setNewTier(e.target.value as Guest["loyaltyTier"])}
                  options={[
                    { value: "Bronze", label: "Bronze" },
                    { value: "Silver", label: "Silver" },
                    { value: "Gold", label: "Gold" },
                    { value: "Platinum", label: "Platinum" }
                  ]}
                />
              </div>
              <Button type="submit" variant="primary" className="h-[41px] px-6">
                Save
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Controls */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", "Platinum", "Gold", "Silver", "Bronze"].map(tier => (
              <button
                key={tier}
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg smooth-transition border
                  ${tierFilter === tier 
                    ? "bg-primary-navy text-white border-primary-navy" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                {tier}
              </button>
            ))}
          </div>
          <div className="w-full md:w-64">
            <Input
              placeholder="Search by name, email or phone..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Guest Cards list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuests.map(g => (
          <Card key={g.id} className="hover:shadow-md">
            {/* Top row */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 tracking-tight">{g.name}</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: {g.id}</span>
              </div>
              <Badge variant={getTierColor(g.loyaltyTier)}>
                {g.loyaltyTier}
              </Badge>
            </div>

            {/* Details */}
            <div className="mt-4 space-y-2.5 text-xs text-slate-600 border-t border-b border-slate-100 py-3.5 my-3">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{g.email || "No email on record"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{g.phone || "No phone on record"}</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex items-center justify-between text-xs mt-3 pt-1">
              <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Visits: {g.visitsCount}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-800 font-bold">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                <span>Total spent: ${g.totalSpent.toLocaleString()}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredGuests.length === 0 && (
        <Card bodyClassName="p-12 text-center flex flex-col items-center justify-center gap-3 bg-white">
          <Search className="w-12 h-12 text-slate-300" />
          <h3 className="text-sm font-bold text-slate-700">No guests profiles found</h3>
          <p className="text-xs text-slate-400">Try refining your search keyword or tier filters.</p>
        </Card>
      )}
    </div>
  );
};
