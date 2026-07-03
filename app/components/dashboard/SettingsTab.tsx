import React, { useState } from "react";
import { Settings, Save, Bell, Shield, Coins, Home, Clock } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Alert } from "../ui/Alert";

interface SettingsTabProps {
  hotelName: string;
  onUpdateHotelName: (name: string) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ 
  hotelName, 
  onUpdateHotelName 
}) => {
  const [name, setName] = useState(hotelName);
  const [email, setEmail] = useState("contact@ssvilla.com");
  const [phone, setPhone] = useState("+1 (555) 888-0000");
  const [address, setAddress] = useState("100 Resort Boulevard, Coastal Paradise");
  
  // Financial state
  const [currency, setCurrency] = useState("USD ($)");
  const [taxRate, setTaxRate] = useState("12");
  const [serviceFee, setServiceFee] = useState("10");

  // Status message
  const [alertMsg, setAlertMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAlertMsg(null);

    // Simulate saving settings
    setTimeout(() => {
      onUpdateHotelName(name);
      setIsLoading(false);
      setAlertMsg({
        type: "success",
        text: "Configuration saved successfully. System parameters updated."
      });
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Resort Configuration</h1>
          <p className="text-sm text-slate-500 mt-1">Configure profile branding, taxes, currencies, and notification hooks</p>
        </div>
      </div>

      {alertMsg && (
        <Alert variant={alertMsg.type} onClose={() => setAlertMsg(null)}>
          {alertMsg.text}
        </Alert>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Details */}
        <Card 
          title="Resort Identity Profile" 
          subtitle="Branding labels seen by guests and staff on invoices and schedules"
          leftIcon={<Home className="w-5 h-5 text-primary-blue" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hotel / Resort Name"
              required
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <Input
              label="Contact Email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <Input
              label="Reservations Phone"
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
            <Input
              label="Physical Address"
              required
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
          </div>
        </Card>

        {/* Financial Rules */}
        <Card 
          title="Financial Rates & Currency" 
          subtitle="Taxation rates and service surcharges applied to guest stays"
          leftIcon={<Coins className="w-5 h-5 text-indigo-600" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Default Billing Currency"
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              options={[
                { value: "USD ($)", label: "USD ($) - United States Dollar" },
                { value: "EUR (€)", label: "EUR (€) - Euro" },
                { value: "GBP (£)", label: "GBP (£) - British Pound" },
                { value: "CAD (C$)", label: "CAD (C$) - Canadian Dollar" }
              ]}
            />
            <Input
              label="Lodging Tax Rate (%)"
              type="number"
              required
              value={taxRate}
              onChange={e => setTaxRate(e.target.value)}
            />
            <Input
              label="Resort Service Charge (%)"
              type="number"
              required
              value={serviceFee}
              onChange={e => setServiceFee(e.target.value)}
            />
          </div>
        </Card>

        {/* Shift Timings config */}
        <Card 
          title="Roster Shift Schedules" 
          subtitle="Shift durations and bounds for scheduling reports"
          leftIcon={<Clock className="w-5 h-5 text-amber-600" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-slate-500">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
              <span className="text-slate-700 block font-bold">Morning Shift</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Starts at 6:00 AM</span>
              <span className="text-[10px] text-slate-400 block">Ends at 2:00 PM</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
              <span className="text-slate-700 block font-bold">Evening Shift</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Starts at 2:00 PM</span>
              <span className="text-[10px] text-slate-400 block">Ends at 10:00 PM</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
              <span className="text-slate-700 block font-bold">Night Shift</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Starts at 10:00 PM</span>
              <span className="text-[10px] text-slate-400 block">Ends at 6:00 AM</span>
            </div>
          </div>
        </Card>

        {/* Actions bar */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" type="button" disabled={isLoading} onClick={() => setName(hotelName)}>
            Revert Changes
          </Button>
          <Button 
            variant="primary" 
            type="submit" 
            isLoading={isLoading}
            leftIcon={<Save className="w-4 h-4" />}
          >
            Save Configuration
          </Button>
        </div>
      </form>
    </div>
  );
};
