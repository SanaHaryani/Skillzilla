"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function InboxPage() {
    // Stores all conversation previews for the logged-in user
    const [conversations, setConversations] = useState<any[]>([]);

    useEffect(() => {
        // Checks whether a user session exists
        const storedUser = sessionStorage.getItem("user");

        if (!storedUser) {
            window.location.href = "/login";
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        fetchConversations(parsedUser.email);
    }, []);

    // Fetches all messages involving the current user and group them by conversation partner
    const fetchConversations = async (email: string) => {
        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .or(`sender.eq.${email},receiver.eq.${email}`)
            .order("id", { ascending: false });

        if (error || !data) return;

        const grouped: Record<string, any> = {};

        data.forEach((message: any) => {
            const otherEmail =
                message.sender === email ? message.receiver : message.sender;

            if (!grouped[otherEmail]) {
                grouped[otherEmail] = {
                    email: otherEmail,
                    lastMessage: message.message,
                    unreadCount: 0,
                };
            }

            if (message.receiver === email && message.is_read === false) {
                grouped[otherEmail].unreadCount += 1;
            }
        });

        setConversations(Object.values(grouped));
    };

    // Opens the selected conversation by loading the user profile into local storage
    const openConversation = async (otherEmail: string) => {
        const { data, error } = await supabase
            .from("profiles")
            .select("id, name, email, skill_offer, skill_learn")
            .eq("email", otherEmail)
            .single();

        if (error || !data) {
            alert("Could not open conversation");
            return;
        }

        localStorage.setItem("chatUser", JSON.stringify(data));
        window.location.href = "/chat";
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-10">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                Inbox
            </h1>

            <div className="max-w-3xl mx-auto space-y-4">
                {conversations.length === 0 ? (
                    <div className="bg-white p-6 rounded-2xl shadow text-center text-gray-600">
                        No conversations yet.
                    </div>
                ) : (
                    conversations.map((conversation) => (
                        <div
                            key={conversation.email}
                            className="bg-white p-6 rounded-2xl shadow flex justify-between items-center"
                        >
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {conversation.email}
                                </h2>
                                <p className="text-gray-600 text-sm mt-1">
                                    Last message: {conversation.lastMessage}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                {conversation.unreadCount > 0 && (
                                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
                                        {conversation.unreadCount} new
                                    </span>
                                )}

                                <button
                                    onClick={() => openConversation(conversation.email)}
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                                >
                                    Open Chat
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}