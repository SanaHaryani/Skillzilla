"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Users() {
    // Store all users, search input, current logged-in user, and unread message counts
    const [users, setUsers] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [unreadBySender, setUnreadBySender] = useState<Record<string, number>>(
        {}
    );

    useEffect(() => {
        // Check whether a user session exists
        const storedUser = sessionStorage.getItem("user");

        if (!storedUser) {
            window.location.href = "/login";
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        setCurrentUser(parsedUser);

        // Loads user profiles and unread message counts
        fetchUsers();
        fetchUnreadCounts(parsedUser.email);

        // Refresh unread counts every 3 seconds
        const interval = setInterval(() => {
            fetchUnreadCounts(parsedUser.email);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Fetches all profiles except sensitive fields such as password
    const fetchUsers = async () => {
        const { data, error } = await supabase
            .from("profiles")
            .select("id, name, email, skill_offer, skill_learn");

        if (!error && data) {
            setUsers(data);
        }
    };

    // Counts unread messages by sender for the current logged-in user
    const fetchUnreadCounts = async (email: string) => {
        const { data, error } = await supabase
            .from("messages")
            .select("sender")
            .eq("receiver", email)
            .eq("is_read", false);

        if (error || !data) return;

        const counts: Record<string, number> = {};

        data.forEach((message: any) => {
            counts[message.sender] = (counts[message.sender] || 0) + 1;
        });

        setUnreadBySender(counts);
    };

    // Stores selected user and open the chat page
    const handleConnect = (selectedUser: any) => {
        if (!currentUser) return;

        if (selectedUser.email === currentUser.email) {
            alert("You cannot chat with yourself.");
            return;
        }

        localStorage.setItem("chatUser", JSON.stringify(selectedUser));
        window.location.href = "/chat";
    };

    // Allows users to delete only their own profile
    const handleDelete = async (id: number) => {
        const confirmDelete = confirm(
            "Are you sure you want to delete your profile?"
        );
        if (!confirmDelete) return;

        const { error } = await supabase.from("profiles").delete().eq("id", id);

        if (error) {
            alert("Error deleting profile");
            return;
        }

        // Clear session and redirect after deleting own profile
        sessionStorage.removeItem("user");
        localStorage.removeItem("chatUser");
        window.location.href = "/register";
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-10">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                Explore Skills
            </h1>

            {/* Searches input for filtering users by offered skill */}
            <div className="max-w-2xl mx-auto mb-8">
                <input
                    type="text"
                    placeholder="Search by offered skill..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-3 rounded-lg border border-gray-300 text-black"
                />
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                {users
                    .filter((user) =>
                        user.skill_offer?.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((user) => {
                        const isOwnProfile = currentUser?.email === user.email;
                        const unreadCount = unreadBySender[user.email] || 0;

                        return (
                            <div
                                key={user.id}
                                className="bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/40 hover:shadow-2xl transition"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="text-xl font-bold text-gray-900">
                                        {user.name}
                                    </h2>

                                    {!isOwnProfile && unreadCount > 0 && (
                                        <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
                                            {unreadCount} new
                                        </span>
                                    )}
                                </div>

                                <p className="text-gray-700 mb-1">
                                    <span className="font-semibold">Offers:</span>{" "}
                                    {user.skill_offer}
                                </p>

                                <p className="text-gray-700 mb-4">
                                    <span className="font-semibold">Wants:</span>{" "}
                                    {user.skill_learn}
                                </p>

                                {!isOwnProfile && (
                                    <button
                                        onClick={() => handleConnect(user)}
                                        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition mb-2"
                                    >
                                        {unreadCount > 0 ? `Open Chat (${unreadCount})` : "Connect"}
                                    </button>
                                )}

                                {isOwnProfile && (
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                                    >
                                        Delete My Profile
                                    </button>
                                )}
                            </div>
                        );
                    })}
            </div>
        </main>
    );
}