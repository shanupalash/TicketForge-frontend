"use client";

import { useEffect, useState } from "react";
import axios from "@/lib/api";
import TicketList from "@/components/TicketList";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { Ticket } from "@/types";

export default function Admin() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
    } else {
      fetchTickets();
      fetchAgents();
    }
  }, [router]);

  const fetchTickets = async () => {
    try {
      const res = await axios.get("/admin/tickets");
      setTickets(res.data);
    } catch (error) {
      console.error("Failed to fetch admin tickets", error);
    }
  };

  const fetchAgents = async () => {
    try {
      const res = await axios.get("/users");
      setAgents(res.data.filter((u: any) => u.roles.includes("SUPPORT_AGENT")));
    } catch (error) {
      console.error("Failed to fetch agents", error);
    }
  };

  const assignTicket = async (ticketId: number, agentId: number) => {
    try {
      await axios.put(`/tickets/${ticketId}`, { assigneeId: agentId });
      fetchTickets();
    } catch (error) {
      console.error("Failed to assign", error);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl mb-6 font-bold text-blue-600">Admin Panel</h1>
        <div className="space-y-4">
          {tickets.map((t) => (
            <div
              key={t.id}
              className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{t.subject}</p>
                <p className="text-sm text-gray-600">
                  by <strong>{t.createdBy.username}</strong> | Status:{" "}
                  <strong>{t.status}</strong>
                </p>
              </div>
              <select
                disabled={!!t.assignee}
                onChange={(e) => assignTicket(t.id, parseInt(e.target.value))}
                className="border p-2 rounded"
              >
                <option value="">Assign to Agent</option>
                {agents.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.username}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
