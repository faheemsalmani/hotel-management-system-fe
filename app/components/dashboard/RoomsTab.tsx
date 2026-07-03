import React, { useState } from "react";
import { Grid, List, Filter, Brush, Plus, Info, RefreshCw, PenTool } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge, BadgeVariant } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Room } from "../../utils/mockData";

interface RoomsTabProps {
  rooms: Room[];
  onUpdateRoomStatus: (roomNumber: string, status: Room["status"]) => void;
  onAddRoom: (room: Room) => void;
  onOpenBookingModalWithRoom: (roomNumber: string) => void;
}

export const RoomsTab: React.FC<RoomsTabProps> = ({
  rooms,
  onUpdateRoomStatus,
  onAddRoom,
  onOpenBookingModalWithRoom,
}) => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [floorFilter, setFloorFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // New room form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRoomNo, setNewRoomNo] = useState("");
  const [newRoomType, setNewRoomType] = useState<Room["type"]>("Superior Room");
  const [newRoomPrice, setNewRoomPrice] = useState("180");
  const [newRoomFloor, setNewRoomFloor] = useState("1");
  const [newRoomMaxGuests, setNewRoomMaxGuests] = useState("2");
  const [newRoomAmenities, setNewRoomAmenities] = useState("WiFi, AC, TV");

  // Filtering logic
  const filteredRooms = rooms.filter(room => {
    const matchesStatus = statusFilter === "All" || room.status === statusFilter;
    const matchesType = typeFilter === "All" || room.type === typeFilter;
    const matchesFloor = floorFilter === "All" || room.floor.toString() === floorFilter;
    const matchesSearch = room.number.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesType && matchesFloor && matchesSearch;
  });

  const getStatusBadgeVariant = (status: Room["status"]): BadgeVariant => {
    switch (status) {
      case "Available": return "success";
      case "Occupied": return "info";
      case "Cleaning": return "warning";
      case "Out of Order": return "error";
      default: return "neutral";
    }
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomNo.trim()) return;

    const parsedAmenities = newRoomAmenities
      .split(",")
      .map(a => a.trim())
      .filter(a => a.length > 0);

    const room: Room = {
      id: `r-${Date.now()}`,
      number: newRoomNo,
      type: newRoomType,
      price: parseFloat(newRoomPrice) || 150,
      status: "Available",
      floor: parseInt(newRoomFloor) || 1,
      amenities: parsedAmenities,
      maxGuests: parseInt(newRoomMaxGuests) || 2,
    };

    onAddRoom(room);
    setNewRoomNo("");
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary-navy sm:text-3xl">Room Inventory</h1>
          <p className="text-sm text-slate-500 mt-1">Manage room assignments, housekeeping, and maintenance statuses</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md smooth-transition ${viewMode === "grid" ? "bg-slate-100 text-primary-navy" : "text-slate-400 hover:text-slate-600"}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md smooth-transition ${viewMode === "list" ? "bg-slate-100 text-primary-navy" : "text-slate-400 hover:text-slate-600"}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setShowAddForm(!showAddForm)}
          >
            Add Room
          </Button>
        </div>
      </div>

      {/* Add Room Form Collapsible */}
      {showAddForm && (
        <Card title="Register New Room" subtitle="Expand the resort capacity with a new suite or villa" className="bg-slate-50 border-dashed animate-fade-in">
          <form onSubmit={handleCreateRoom} className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
            <div className="md:col-span-1">
              <Input
                label="Room Number"
                placeholder="e.g. 305"
                required
                value={newRoomNo}
                onChange={e => setNewRoomNo(e.target.value)}
              />
            </div>
            <div className="md:col-span-1">
              <Select
                label="Room Type"
                value={newRoomType}
                onChange={e => setNewRoomType(e.target.value as Room["type"])}
                options={[
                  { value: "Superior Room", label: "Superior Room" },
                  { value: "Deluxe Room", label: "Deluxe Room" },
                  { value: "Executive Suite", label: "Executive Suite" },
                  { value: "Presidential Villa", label: "Presidential Villa" }
                ]}
              />
            </div>
            <div className="md:col-span-1">
              <Input
                label="Price per Night ($)"
                type="number"
                required
                value={newRoomPrice}
                onChange={e => setNewRoomPrice(e.target.value)}
              />
            </div>
            <div className="md:col-span-1">
              <Select
                label="Floor"
                value={newRoomFloor}
                onChange={e => setNewRoomFloor(e.target.value)}
                options={[
                  { value: "1", label: "Floor 1" },
                  { value: "2", label: "Floor 2" },
                  { value: "3", label: "Floor 3" },
                  { value: "4", label: "Floor 4" }
                ]}
              />
            </div>
            <div className="md:col-span-1">
              <Input
                label="Max Guests"
                type="number"
                required
                value={newRoomMaxGuests}
                onChange={e => setNewRoomMaxGuests(e.target.value)}
              />
            </div>
            <div className="md:col-span-1">
              <Button type="submit" variant="primary" className="w-full h-[41px]">
                Create
              </Button>
            </div>
            <div className="md:col-span-6">
              <Input
                label="Amenities (Comma separated)"
                placeholder="WiFi, AC, Smart TV, Mini Bar, Ocean View"
                value={newRoomAmenities}
                onChange={e => setNewRoomAmenities(e.target.value)}
              />
            </div>
          </form>
        </Card>
      )}

      {/* Filter and Search Bar */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            {["All", "Available", "Occupied", "Cleaning", "Out of Order"].map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg smooth-transition border
                  ${statusFilter === status 
                    ? "bg-primary-navy text-white border-primary-navy" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Advanced Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-40">
              <Select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
                options={[
                  { value: "All", label: "All Room Types" },
                  { value: "Superior Room", label: "Superior" },
                  { value: "Deluxe Room", label: "Deluxe" },
                  { value: "Executive Suite", label: "Executive Suite" },
                  { value: "Presidential Villa", label: "Presidential" }
                ]}
              />
            </div>
            <div className="w-32">
              <Select
                value={floorFilter}
                onChange={e => setFloorFilter(e.target.value)}
                options={[
                  { value: "All", label: "All Floors" },
                  { value: "1", label: "Floor 1" },
                  { value: "2", label: "Floor 2" },
                  { value: "3", label: "Floor 3" },
                  { value: "4", label: "Floor 4" }
                ]}
              />
            </div>
            <div className="w-48">
              <Input
                placeholder="Search Room #..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Grid Rendering */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRooms.map(room => (
            <Card
              key={room.id}
              bodyClassName="p-5 flex flex-col justify-between h-[230px]"
              className="hover:scale-[1.01] hover:shadow-md"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-extrabold text-primary-navy">
                    Room {room.number}
                  </span>
                  <Badge variant={getStatusBadgeVariant(room.status)}>
                    {room.status}
                  </Badge>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-slate-800">${room.price}</span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">/ night</p>
                </div>
              </div>

              {/* Middle Row */}
              <div className="my-3 space-y-1.5 flex-1">
                <span className="text-xs font-bold text-slate-500 block">{room.type}</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {room.amenities.slice(0, 3).map((am, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-slate-100 text-[10px] font-semibold text-slate-500 rounded">
                      {am}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-semibold text-slate-500 rounded">
                      +{room.amenities.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions Row */}
              <div className="border-t border-slate-100 pt-3 flex items-center justify-between gap-2 mt-auto">
                <span className="text-[10px] text-slate-400 font-semibold">Max Guests: {room.maxGuests}</span>
                <div className="flex items-center gap-1.5">
                  {room.status === "Available" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="py-1 px-2.5 text-xs h-7.5"
                        onClick={() => onUpdateRoomStatus(room.number, "Out of Order")}
                      >
                        Block
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        className="py-1 px-2.5 text-xs h-7.5"
                        onClick={() => onOpenBookingModalWithRoom(room.number)}
                      >
                        Book
                      </Button>
                    </>
                  )}
                  {room.status === "Occupied" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="py-1 px-2.5 text-xs h-7.5 text-amber-600 border-amber-100 hover:bg-amber-50"
                      onClick={() => onUpdateRoomStatus(room.number, "Cleaning")}
                    >
                      Checkout
                    </Button>
                  )}
                  {room.status === "Cleaning" && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="py-1 px-2.5 text-xs h-7.5 bg-slate-800"
                      leftIcon={<Brush className="w-3.5 h-3.5" />}
                      onClick={() => onUpdateRoomStatus(room.number, "Available")}
                    >
                      Cleaned
                    </Button>
                  )}
                  {room.status === "Out of Order" && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="py-1 px-2.5 text-xs h-7.5"
                      onClick={() => onUpdateRoomStatus(room.number, "Available")}
                    >
                      Release
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* List Rendering */
        <Card bodyClassName="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-4 pl-6">Room Number</th>
                  <th className="p-4">Room Type</th>
                  <th className="p-4">Floor</th>
                  <th className="p-4">Max Guests</th>
                  <th className="p-4">Amenities</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRooms.map(room => (
                  <tr key={room.id} className="hover:bg-slate-50/50 smooth-transition">
                    <td className="p-4 pl-6 font-bold text-primary-navy">Room {room.number}</td>
                    <td className="p-4 text-slate-600 font-semibold">{room.type}</td>
                    <td className="p-4 text-slate-500 font-medium">Floor {room.floor}</td>
                    <td className="p-4 text-slate-500">{room.maxGuests} guests</td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {room.amenities.map((am, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-slate-100 text-[10px] text-slate-500 rounded font-semibold">
                            {am}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 font-bold text-slate-700">${room.price}/night</td>
                    <td className="p-4">
                      <Badge variant={getStatusBadgeVariant(room.status)}>
                        {room.status}
                      </Badge>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {room.status === "Available" && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="h-7 text-xs py-0 px-2.5"
                            onClick={() => onOpenBookingModalWithRoom(room.number)}
                          >
                            Book
                          </Button>
                        )}
                        {room.status === "Occupied" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs py-0 px-2.5 text-amber-600 border-amber-100 hover:bg-amber-50"
                            onClick={() => onUpdateRoomStatus(room.number, "Cleaning")}
                          >
                            Check Out
                          </Button>
                        )}
                        {room.status === "Cleaning" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="h-7 text-xs py-0 px-2.5 bg-slate-800"
                            leftIcon={<Brush className="w-3.5 h-3.5" />}
                            onClick={() => onUpdateRoomStatus(room.number, "Available")}
                          >
                            Mark Clean
                          </Button>
                        )}
                        {room.status === "Out of Order" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs py-0 px-2.5"
                            onClick={() => onUpdateRoomStatus(room.number, "Available")}
                          >
                            Make Available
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
      )}

      {/* Empty State */}
      {filteredRooms.length === 0 && (
        <Card bodyClassName="p-12 text-center flex flex-col items-center justify-center gap-3">
          <Info className="w-12 h-12 text-slate-300" />
          <h3 className="text-sm font-bold text-slate-700">No rooms match your filters</h3>
          <p className="text-xs text-slate-400">Try adjusting your search criteria, status selection, or floors.</p>
          <Button variant="outline" size="sm" onClick={() => {
            setStatusFilter("All");
            setTypeFilter("All");
            setFloorFilter("All");
            setSearchQuery("");
          }}>
            Reset Filters
          </Button>
        </Card>
      )}
    </div>
  );
};
