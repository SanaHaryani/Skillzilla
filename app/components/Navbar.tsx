"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    // Stores the logged-in user for display in the navbar
    const [currentUser, setCurrentUser] = useState<any>(null);

    useEffect(() => {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }
    }, []);

    // Clears the current session and return to login
    const handleLogout = () => {
        sessionStorage.removeItem("user");
        localStorage.removeItem("chatUser");
        window.location.href = "/login";
    };

    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm border-b">
            <div className="flex items-center gap-8">
                <h1 className="text-xl font-bold text-indigo-700">Skillzilla</h1>

                <div className="space-x-6">
                    <Link href="/" className="text-gray-700 hover:text-indigo-600">
                        Home
                    </Link>
                    <Link href="/login" className="text-gray-700 hover:text-indigo-600">
                        Login
                    </Link>
                    <Link href="/register" className="text-gray-700 hover:text-indigo-600">
                        Register
                    </Link>
                    <Link href="/users" className="text-gray-700 hover:text-indigo-600">
                        Users
                    </Link>
                    <Link href="/inbox" className="text-gray-700 hover:text-indigo-600">
                        Inbox
                    </Link>
                    <Link href="/chat" className="text-gray-700 hover:text-indigo-600">
                        Chat
                    </Link>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {currentUser ? (
                    <>
                        <div className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">
                            Logged in: {currentUser.name || currentUser.email}
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <div className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm">
                        Not logged in
                    </div>
                )}
            </div>
        </nav>
    );
}