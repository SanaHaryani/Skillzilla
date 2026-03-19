"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Chat() {
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");

    const user =
        typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("user") || "{}")
            : {};

    const chatUser =
        typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("chatUser") || "{}")
            : {};

    useEffect(() => {
        if (!chatUser?.email) return;
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .or(
                `and(sender.eq.${user.email},receiver.eq.${chatUser.email}),and(sender.eq.${chatUser.email},receiver.eq.${user.email})`
            );

        if (!error && data) setMessages(data);
    };

    const sendMessage = async () => {
        if (!text) return;

        const { error } = await supabase.from("messages").insert([
            {
                sender: user.email,
                receiver: chatUser.email,
                message: text,
            },
        ]);

        if (error) {
            console.error(error);
            alert("Error sending message");
            return;
        }

        setText("");
        fetchMessages();
    };

    if (!chatUser?.email) {
        return (
            <main className="min-h-screen flex items-center justify-center">
                <p>No user selected. Go back and click Connect.</p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f5f5dc] flex flex-col items-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg flex flex-col h-[80vh]">

                {/* Header */}
                <div className="p-4 border-b font-semibold text-lg">
                    Chat with {chatUser.name}
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {messages.map((msg) => {
                        const isMe = msg.sender === user.email;

                        return (
                            <div
                                key={msg.id}
                                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`px-4 py-2 rounded-2xl max-w-xs ${isMe
                                        ? "bg-teal-600 text-white"
                                        : "bg-gray-200 text-gray-800"
                                        }`}
                                >
                                    {!isMe && (
                                        <p className="text-xs font-semibold mb-1">
                                            {chatUser.name}
                                        </p>
                                    )}
                                    {msg.message}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Input */}
                <div className="p-4 border-t flex gap-2">
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 p-3 border rounded-lg focus:outline-none"
                    />
                    <button
                        onClick={sendMessage}
                        className="bg-teal-600 text-white px-5 rounded-lg hover:bg-teal-700"
                    >
                        Send
                    </button>
                </div>
            </div>
        </main>
    );
}