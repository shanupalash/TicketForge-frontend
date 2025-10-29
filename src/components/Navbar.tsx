"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between">
        <div>
          <button
            onClick={() => router.push("/dashboard")}
            className="mr-6 font-semibold"
          >
            My Tickets
          </button>
          <button
            onClick={() => router.push("/admin")}
            className="font-semibold"
          >
            Admin
          </button>
        </div>
        <button onClick={logout} className="font-semibold">
          Logout
        </button>
      </div>
    </nav>
  );
}
