"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Chat() {
    // Stores messages, input text, logged-in user, and selected chat partner
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [chatUser, setChatUser] = useState<any>(null);

    useEffect(() => {
        // Gets the logged-in user and the selected chat partner
        const storedUser = sessionStorage.getItem("user");
        const storedChatUser = localStorage.getItem("chatUser");

        if (!storedUser) {
            window.location.href = "/login";
            return;
        }

        if (!storedChatUser) {
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        const parsedChatUser = JSON.parse(storedChatUser);

        // Prevents users from opening a chat with themselves
        if (parsedUser.email === parsedChatUser.email) {
            return;
        }

        setCurrentUser(parsedUser);
        setChatUser(parsedChatUser);

        // Load messages once immediately
        loadConversation(parsedUser, parsedChatUser);

        // Refresh conversation every 3 seconds
        const interval = setInterval(() => {
            loadConversation(parsedUser, parsedChatUser);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Load the conversation and mark unread incoming messages as read
    const loadConversation = async (user: any, selectedChatUser: any) => {
        await markMessagesAsRead(user, selectedChatUser);
        await fetchMessages(user, selectedChatUser);
    };

    // Mark unread messages from the selected chat user as read
    const markMessagesAsRead = async (user: any, selectedChatUser: any) => {
        await supabase
            .from("messages")
            .update({ is_read: true })
            .eq("sender", selectedChatUser.email)
            .eq("receiver", user.email)
            .eq("is_read", false);
    };

    // Fetches all messages exchanged between the logged-in user and the selected chat user
    const fetchMessages = async (user: any, selectedChatUser: any) => {
        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .or(
                `and(sender.eq.${user.email},receiver.eq.${selectedChatUser.email}),and(sender.eq.${selectedChatUser.email},receiver.eq.${user.email})`
            )
            .order("id", { ascending: true });

        if (!error && data) {
            setMessages(data);
        }
    };

    // Sends a new message to the selected chat user
    const sendMessage = async () => {
        if (!text || !currentUser || !chatUser) return;

        const { error } = await supabase.from("messages").insert([
            {
                sender: currentUser.email,
                receiver: chatUser.email,
                message: text,
                is_read: false,
            },
        ]);

        if (error) {
            alert(error.message);
            return;
        }

        setText("");
        fetchMessages(currentUser, chatUser);
    };

    // Shows a friendly message if no chat partner is selected
    if (!chatUser) {
        return (
            <main className="min-h-screen flex flex-col items-center justify-center text-center">
                <h2 className="text-xl font-semibold text-gray-700 mb-2">
                    No conversation selected
                </h2>
                <p className="text-gray-500">
                    Go to Inbox or Users to start chatting.
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f5f5dc] flex flex-col items-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg flex flex-col h-[80vh]">
                {/* Chat header */}
                <div className="p-4 border-b font-semibold text-lg text-gray-800 flex justify-between items-center">
                    <span>Chat with {chatUser.name || chatUser.email}</span>
                </div>

                {/* Messages area */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {messages.map((message) => {
                        const isMe = message.sender === currentUser?.email;

                        return (
                            <div
                                key={message.id}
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
                                            {chatUser.name || chatUser.email}
                                        </p>
                                    )}
                                    {message.message}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Input area */}
                <div className="p-4 border-t flex gap-2">
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 p-3 border rounded-lg focus:outline-none text-black"
                    />
                    <button
                        onClick={sendMessage}
                        className="bg-teal-600 text-white px-5 rounded-lg hover:bg-teal-700 transition"
                    >
                        Send
                    </button>
                </div>
            </div>
        </main>
    );
}