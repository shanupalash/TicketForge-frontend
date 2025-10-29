"use client";

import { useEffect, useState } from "react";
import axios from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Ticket } from "@/types";

const CommentSection = dynamic(() => import("@/components/CommentSection"), {
  ssr: false,
});

export default function TicketDetail() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [error, setError] = useState("");
  const { id } = useParams(); // ← string | string[]
  const router = useRouter();

  const ticketId = Array.isArray(id) ? id[0] : id; // ← CRITICAL FIX

  const currentUser =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : {};

  useEffect(() => {
    if (ticketId) fetchTicket();
  }, [ticketId]);

  const fetchTicket = async () => {
    try {
      const res = await axios.get(`/tickets/${ticketId}`);
      setTicket(res.data);
    } catch (error) {
      console.error("Failed to fetch ticket", error);
    }
  };

  const updateStatus = async (newStatus: string) => {
    setError("");
    try {
      const payload: any = { status: newStatus };
      if (newStatus === "IN_PROGRESS" && !ticket?.assignee) {
        payload.assigneeId = currentUser.id;
      }
      await axios.put(`/tickets/${ticketId}`, payload); // ← use ticketId
      fetchTicket();
    } catch (error: any) {
      setError("You don't have permission to update the status.");
    }
  };

  if (!ticket) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow max-w-4xl mx-auto">
      <button
        onClick={() => router.push("/dashboard")}
        className="mb-4 text-blue-600 hover:underline"
      >
        Back to Tickets
      </button>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      <h1 className="text-2xl font-bold text-gray-800">{ticket.subject}</h1>
      <p className="mt-2 text-gray-600">{ticket.description}</p>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`ml-1 px-3 py-1 rounded text-sm font-medium ${
              ticket.status === "OPEN"
                ? "bg-green-100 text-green-800"
                : ticket.status === "IN_PROGRESS"
                ? "bg-yellow-100 text-yellow-800"
                : ticket.status === "RESOLVED"
                ? "bg-blue-100 text-blue-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {ticket.status}
          </span>
        </p>

        {ticket.canUpdateStatus &&
          ticket.status !== "RESOLVED" &&
          ticket.status !== "CLOSED" && (
            <div className="mt-4 flex gap-2">
              {ticket.status === "OPEN" && (
                <button
                  onClick={() => updateStatus("IN_PROGRESS")}
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Start Progress
                </button>
              )}
              <button
                onClick={() => updateStatus("RESOLVED")}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Mark as Resolved
              </button>
            </div>
          )}

        <p>
          <strong>Priority:</strong>{" "}
          <span
            className={`ml-1 px-3 py-1 rounded text-sm text-white ${
              ticket.priority === "URGENT"
                ? "bg-red-500"
                : ticket.priority === "HIGH"
                ? "bg-orange-500"
                : ticket.priority === "MEDIUM"
                ? "bg-blue-500"
                : "bg-gray-500"
            }`}
          >
            {ticket.priority}
          </span>
        </p>

        <p className="text-sm text-gray-600">
          Created by: <strong>{ticket.createdBy.username}</strong> on{" "}
          {new Date(ticket.createdAt).toLocaleString()}
        </p>

        {ticket.assignee && (
          <p className="text-sm text-gray-600">
            Assigned to: <strong>{ticket.assignee.username}</strong>
          </p>
        )}
      </div>

      <CommentSection
        ticketId={ticketId}
        comments={ticket.comments}
        onComment={fetchTicket}
      />
    </div>
  );
}
