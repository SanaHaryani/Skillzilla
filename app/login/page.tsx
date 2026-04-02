"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import CryptoJS from "crypto-js";

export default function Login() {
    // Form fields and UI feedback
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    // Handles login form submission
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Basic validation
        if (!email || !password) {
            setMessage("Please enter email and password");
            return;
        }

        // Hashes the password before checking it in the database
        const hashedPassword = CryptoJS.SHA256(password).toString();

        // Checks whether a matching user exist
        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("email", email)
            .eq("password", hashedPassword)
            .single();

        if (error || !data) {
            setMessage("Invalid credentials");
            return;
        }

        // Stores the logged-in user for the current browser session
        sessionStorage.setItem("user", JSON.stringify(data));
        setMessage("Login successful!");

        // Redirects to the users page after successful login
        setTimeout(() => {
            window.location.href = "/users";
        }, 1000);
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-blue-600">
            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
            >
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-3 p-2 border rounded text-black"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-4 p-2 border rounded text-black"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                    Login
                </button>

                {message && (
                    <p className="mt-4 text-center text-red-500">{message}</p>
                )}
            </form>
        </main>
    );
}