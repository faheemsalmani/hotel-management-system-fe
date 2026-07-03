import React, { useState } from "react";
import { Search, UserCheck, Star, Mail, Phone, Plus, ShieldCheck, CheckCircle } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge, BadgeVariant } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Staff } from "../../utils/mockData";

interface StaffTabProps {
  staff: Staff[];
  onAddStaff: (member: Staff) => void;
  onUpdateStaffStatus: (staffId: string, status: Staff["status"]) => void;
}

export const StaffTab: React.FC<StaffTabProps> = ({ 
  staff, 
  onAddStaff, 
  onUpdateStaffStatus 
}) => {
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Roster form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRole, setNewRole] = useState<Staff["role"]>("Receptionist");
  const [newShift, setNewShift] = useState<Staff["shift"]>("Morning (6 AM - 2 PM)");

  // Filtering
  const filteredStaff = staff.filter(member => {
    const matchesRole = roleFilter === "All" || member.role === roleFilter;
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          member.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const getStatusBadge = (status: Staff["status"]): BadgeVariant => {
    switch (status) {
      case "On Duty": return "success";
      case "Off Duty": return "neutral";
      case "On Leave": return "warning";
      default: return "neutral";
    }
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const member: Staff = {
      id: `s-${Date.now()}`,
      name: newName,
      role: newRole,
      email: newEmail,
      phone: newPhone,
      status: "Off Duty",
      shift: newShift,
      rating: 5.0,
    };

    onAddStaff(member);
    
    // Reset Form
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
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Staff & Roles</h1>
          <p className="text-sm text-slate-500 mt-1">Manage shift scheduling, employee roster directory, and active status logs</p>
        </div>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          Add Employee
        </Button>
      </div>

      {/* Add Staff Form */}
      {showAddForm && (
        <Card title="Add Employee Profile" subtitle="Register a new crew member to rosters and shift schedules">
          <form onSubmit={handleCreateStaff} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <Input
              label="Full Name"
              required
              placeholder="e.g. Liam Harrison"
              value={newName}
              onChange={e => setNewName(e.target.value)}
            />
            <Input
              label="Company Email"
              type="email"
              placeholder="e.g. liam.h@ssvilla.com"
              value={newEmail}
              onChange={e => setNewEmail(e.target.value)}
            />
            <Input
              label="Phone Number"
              placeholder="e.g. +1 (555) 777-1212"
              value={newPhone}
              onChange={e => setNewPhone(e.target.value)}
            />
            <Select
              label="Assigned Role"
              value={newRole}
              onChange={e => setNewRole(e.target.value as Staff["role"])}
              options={[
                { value: "Receptionist", label: "Receptionist" },
                { value: "Housekeeping", label: "Housekeeping" },
                { value: "Maintenance", label: "Maintenance" },
                { value: "Chef", label: "Chef" },
                { value: "Concierge", label: "Concierge" },
                { value: "General Manager", label: "General Manager" }
              ]}
            />
            <div className="flex gap-2">
              <div className="flex-1">
                <Select
                  label="Work Shift"
                  value={newShift}
                  onChange={e => setNewShift(e.target.value as Staff["shift"])}
                  options={[
                    { value: "Morning (6 AM - 2 PM)", label: "Morning (6am-2pm)" },
                    { value: "Evening (2 PM - 10 PM)", label: "Evening (2pm-10pm)" },
                    { value: "Night (10 PM - 6 AM)", label: "Night (10pm-6am)" }
                  ]}
                />
              </div>
              <Button type="submit" variant="primary" className="h-[41px]">
                Create
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Controls */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", "Receptionist", "Housekeeping", "Maintenance", "Chef", "Concierge"].map(r => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg smooth-transition border
                  ${roleFilter === r 
                    ? "bg-primary-navy text-white border-primary-navy" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                {r === "All" ? "All Roles" : r}
              </button>
            ))}
          </div>
          <div className="w-full md:w-64">
            <Input
              placeholder="Search by name or email..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Staff directory list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map(member => (
          <Card key={member.id} className="hover:shadow-md">
            {/* Top row */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 tracking-tight">{member.name}</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{member.role}</span>
              </div>
              <Badge variant={getStatusBadge(member.status)}>
                {member.status}
              </Badge>
            </div>

            {/* Performance Review score */}
            <div className="flex items-center gap-1 mt-2 text-xs font-bold text-slate-700">
              <Star className="w-4 h-4 fill-amber-400 stroke-amber-500" />
              <span>{member.rating.toFixed(1)} Rating</span>
            </div>

            {/* Details */}
            <div className="mt-4 space-y-2.5 text-xs text-slate-600 border-t border-b border-slate-100 py-3.5 my-3">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{member.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-slate-400" />
                <span>Shift: <span className="font-semibold text-slate-700">{member.shift.split(" ")[0]}</span></span>
              </div>
            </div>

            {/* Bottom duty action buttons */}
            <div className="flex items-center justify-between text-xs mt-3 pt-1 gap-2">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Duty Toggle</span>
              <div className="flex items-center gap-1.5">
                {member.status !== "On Duty" && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="py-1 px-2.5 text-xs h-7 text-emerald-600 border-emerald-100 hover:bg-emerald-50 hover:border-emerald-200"
                    onClick={() => onUpdateStaffStatus(member.id, "On Duty")}
                  >
                    Set On Duty
                  </Button>
                )}
                {member.status === "On Duty" && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="py-1 px-2.5 text-xs h-7 text-slate-600 border-slate-200 hover:bg-slate-50"
                    onClick={() => onUpdateStaffStatus(member.id, "Off Duty")}
                  >
                    Off Duty
                  </Button>
                )}
                {member.status !== "On Leave" && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="py-1 px-2 text-xs h-7 text-amber-600"
                    onClick={() => onUpdateStaffStatus(member.id, "On Leave")}
                  >
                    Leave
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <Card bodyClassName="p-12 text-center flex flex-col items-center justify-center gap-3">
          <Search className="w-12 h-12 text-slate-300" />
          <h3 className="text-sm font-bold text-slate-700">No staff members found</h3>
          <p className="text-xs text-slate-400">Try adjusting your keyword filter or search strings.</p>
        </Card>
      )}
    </div>
  );
};
