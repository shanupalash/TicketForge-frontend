import Link from "next/link";
import { Ticket } from "@/types";

export default function TicketList({
  tickets,
  isAdmin = false,
}: {
  tickets: Ticket[];
  isAdmin?: boolean;
}) {
  return (
    <div className="space-y-4">
      {tickets.length === 0 ? (
        <p className="text-gray-500">No tickets found.</p>
      ) : (
        tickets.map((t) => (
          <div
            key={t.id}
            className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
          >
            <div>
              <Link
                href={`/tickets/${t.id}`}
                className="text-blue-600 font-semibold hover:underline"
              >
                {t.subject}
              </Link>
              <div className="text-sm text-gray-600 mt-1">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium mr-2 ${
                    t.status === "OPEN"
                      ? "bg-green-100 text-green-800"
                      : t.status === "IN_PROGRESS"
                      ? "bg-yellow-100 text-yellow-800"
                      : t.status === "RESOLVED"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {t.status}
                </span>
                <span className="text-gray-500">
                  by <strong>{t.createdBy?.username || "Unknown"}</strong>
                </span>
                {t.assignee && (
                  <span className="ml-2 text-gray-500">
                    Assigned to <strong>{t.assignee.username}</strong>
                  </span>
                )}
              </div>
            </div>
            {isAdmin && (
              <span className="text-xs text-gray-400">
                {new Date(t.createdAt).toLocaleString()}
              </span>
            )}
          </div>
        ))
      )}
    </div>
  );
}
