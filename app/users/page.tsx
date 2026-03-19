"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Users() {
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        const currentUser = localStorage.getItem("user");

        if (!currentUser) {
            window.location.href = "/login";
        } else {
            fetchUsers();
        }
    }, []);

    const fetchUsers = async () => {
        const { data, error } = await supabase
            .from("profiles")
            // ✅ Do NOT fetch password (important)
            .select("id, name, email, skill_offer, skill_learn");

        if (!error && data) {
            setUsers(data);
        }
    };

    const handleConnect = (selectedUser: any) => {
        localStorage.setItem("chatUser", JSON.stringify(selectedUser));
        window.location.href = "/chat";
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 p-10">

            <h1 className="text-4xl font-bold text-center mb-10 text-white">
                User Directory
            </h1>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition"
                    >
                        <h2 className="text-xl font-bold text-gray-900 mb-2">
                            {user.name}
                        </h2>

                        <p className="text-gray-700 mb-1">
                            <span className="font-semibold">Offers:</span>{" "}
                            {user.skill_offer}
                        </p>

                        <p className="text-gray-700 mb-4">
                            <span className="font-semibold">Wants:</span>{" "}
                            {user.skill_learn}
                        </p>

                        <button
                            onClick={() => handleConnect(user)}
                            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:opacity-90 transition"
                        >
                            Connect
                        </button>
                    </div>
                ))}
            </div>

        </main>
    );
}