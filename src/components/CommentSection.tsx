"use client";

import { useState } from "react";
import axios from "@/lib/api";
import { Comment } from "@/types";

interface Props {
  ticketId: string;
  comments: Comment[];
  onComment: () => void;
}

export default function CommentSection({
  ticketId,
  comments,
  onComment,
}: Props) {
  const [text, setText] = useState("");

  const add = async () => {
    if (!text.trim()) return;
    await axios.post(`/tickets/${ticketId}/comments`, { text });
    setText("");
    onComment();
  };

  return (
    <div className="mt-6 bg-gray-50 p-4 rounded-lg">
      <h3 className="font-bold text-lg mb-3">Comments</h3>
      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet.</p>
      ) : (
        <div className="space-y-3">
          {comments.map((c) => (
            <div key={c.id} className="bg-white p-3 rounded border">
              <p className="text-sm">
                <strong className="text-blue-600">
                  {c.user?.username || "Unknown"}
                </strong>
                : {c.text}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(c.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
      <textarea
        className="border p-2 w-full mt-4 rounded"
        rows={3}
        placeholder="Add a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white p-2 mt-2 w-full rounded hover:bg-blue-600"
        onClick={add}
      >
        Post Comment
      </button>
    </div>
  );
}
