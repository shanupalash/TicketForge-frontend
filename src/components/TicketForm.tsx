"use client";

import React, { useState } from "react";
import axios from "@/lib/api";

export default function TicketForm({ onCreated }: { onCreated: () => void }) {
  const [subject, setSubject] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const submit = async () => {
    await axios.post("/tickets", { subject, description: desc, priority });
    setSubject("");
    setDesc("");
    setPriority("MEDIUM");
    onCreated();
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <textarea
        className="border p-2 w-full mb-2 rounded"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <select
        className="border p-2 w-full mb-2 rounded"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
        <option value="URGENT">Urgent</option>
      </select>
      <button
        className="bg-green-500 text-white p-2 w-full rounded hover:bg-green-600"
        onClick={submit}
      >
        Create Ticket
      </button>
    </div>
  );
}
