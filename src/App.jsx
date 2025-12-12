import React, { useState, useEffect } from "react";
import { UserPlus, Trash2, Edit2, Check, X } from "lucide-react";

// Hour 1: GuestForm Component - Handling user input
const GuestForm = ({ onAddGuest }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (name.trim() && email.trim()) {
      const formData = { name, email };
      console.log("Form submitted:", formData);
      onAddGuest(formData);
      setName("");
      setEmail("");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Add New Guest</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter guest name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter guest email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <UserPlus size={20} />
          Add Guest
        </button>
      </div>
    </div>
  );
};

// Hour 1 & 2: GuestList Component - Rendering and state management
const GuestList = ({ guests, onToggleRSVP, onRemoveGuest, onUpdateGuest }) => {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const startEdit = (guest) => {
    setEditingId(guest.id);
    setEditName(guest.name);
    setEditEmail(guest.email);
  };

  const saveEdit = (id) => {
    onUpdateGuest(id, { name: editName, email: editEmail });
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  if (guests.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <p className="text-gray-500 text-lg">
          No guests yet. Add your first guest above!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {guests.map((guest) => (
        <div
          key={guest.id}
          className={`bg-white p-4 rounded-lg shadow-md transition ${
            guest.rsvp
              ? "border-l-4 border-green-500"
              : "border-l-4 border-gray-300"
          }`}
        >
          {editingId === guest.id ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => saveEdit(guest.id)}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition flex items-center justify-center gap-2"
                >
                  <Check size={16} />
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="flex-1 bg-gray-400 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition flex items-center justify-center gap-2"
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {guest.name}
                </h3>
                <p className="text-sm text-gray-600">{guest.email}</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                    guest.rsvp
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {guest.rsvp ? "Confirmed" : "Pending"}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onToggleRSVP(guest.id)}
                  className={`px-4 py-2 rounded-md transition ${
                    guest.rsvp
                      ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {guest.rsvp ? "Unconfirm" : "Confirm"}
                </button>
                <button
                  onClick={() => startEdit(guest)}
                  className="p-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => onRemoveGuest(guest.id)}
                  className="p-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// Hour 2: RSVP Summary Component - Displaying computed state
const RSVPSummary = ({ guests }) => {
  const total = guests.length;
  const confirmed = guests.filter((g) => g.rsvp).length;
  const pending = total - confirmed;

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-lg shadow-lg text-white mb-6">
      <h2 className="text-2xl font-bold mb-4">Event Summary</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-3xl font-bold">{total}</p>
          <p className="text-sm opacity-90">Total Guests</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold">{confirmed}</p>
          <p className="text-sm opacity-90">Confirmed</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold">{pending}</p>
          <p className="text-sm opacity-90">Pending</p>
        </div>
      </div>
    </div>
  );
};

// Hour 2: Debug Console - Demonstrating state updates and batching
const DebugConsole = ({ logs }) => {
  return (
    <div className="bg-gray-900 text-green-400 p-4 rounded-lg shadow-md font-mono text-sm max-h-48 overflow-y-auto">
      <h3 className="text-white font-bold mb-2">
        Debug Console (State Updates)
      </h3>
      {logs.length === 0 ? (
        <p className="text-gray-500">No logs yet...</p>
      ) : (
        logs.map((log, index) => (
          <div key={index} className="mb-1">
            <span className="text-gray-400">[{log.time}]</span> {log.message}
          </div>
        ))
      )}
    </div>
  );
};

// Main App Component
const EventPlannerApp = () => {
  const [guests, setGuests] = useState([]);
  const [debugLogs, setDebugLogs] = useState([]);

  const addDebugLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setDebugLogs((prev) => [...prev, { time, message }].slice(-10));
  };

  // Hour 2: useEffect to observe state changes
  useEffect(() => {
    addDebugLog(`State updated: ${guests.length} guests in list`);
  }, [guests]);

  // Hour 1 & 2: Add guest function
  const handleAddGuest = (formData) => {
    const newGuest = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      rsvp: false,
    };

    addDebugLog(`Adding guest: ${formData.name}`);
    setGuests((prevGuests) => [...prevGuests, newGuest]);
    console.log("Guest added, current state:", guests);
    addDebugLog(
      "Note: State logged immediately after setState (still old value)"
    );
  };

  // Hour 2: Toggle RSVP - Demonstrating immutable updates
  const handleToggleRSVP = (id) => {
    addDebugLog(`Toggling RSVP for guest ID: ${id}`);

    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, rsvp: !guest.rsvp } : guest
      )
    );

    // Demonstrating batching
    console.log("Multiple state updates batched together");
    addDebugLog("Multiple setState calls are batched by React");
  };

  // Hour 3: Remove guest - Array manipulation
  const handleRemoveGuest = (id) => {
    addDebugLog(`Removing guest ID: ${id}`);
    setGuests((prevGuests) => prevGuests.filter((guest) => guest.id !== id));
  };

  // Hour 3: Update guest info - Immutable object update
  const handleUpdateGuest = (id, updates) => {
    addDebugLog(`Updating guest ID: ${id}`);
    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, ...updates } : guest
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
          Event Planner App
        </h1>

        <RSVPSummary guests={guests} />

        <GuestForm onAddGuest={handleAddGuest} />

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Guest List</h2>
          <GuestList
            guests={guests}
            onToggleRSVP={handleToggleRSVP}
            onRemoveGuest={handleRemoveGuest}
            onUpdateGuest={handleUpdateGuest}
          />
        </div>

        <DebugConsole logs={debugLogs} />
      </div>
    </div>
  );
};

export default EventPlannerApp;
