"use client";

import { useEffect, useState } from "react";
import axios from "@/lib/api";
import TicketForm from "@/components/TicketForm";
import TicketList from "@/components/TicketList";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { Ticket } from "@/types";

export default function Dashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/");
    else fetchTickets();
  }, [router]);

  const fetchTickets = async () => {
    try {
      const res = await axios.get("/tickets");
      setTickets(res.data);
    } catch (error) {
      console.error("Failed to fetch tickets", error);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl mb-4">My Tickets</h1>
        <TicketForm onCreated={fetchTickets} />
        <TicketList tickets={tickets} />
      </div>
    </div>
  );
}
