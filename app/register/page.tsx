"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import CryptoJS from "crypto-js";

export default function Register() {
    // Form fields and UI feedback
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [skillOffer, setSkillOffer] = useState("");
    const [skillLearn, setSkillLearn] = useState("");
    const [message, setMessage] = useState("");

    // Handles registration form submission
    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Ensures all fields are filled
        if (!name || !email || !password || !skillOffer || !skillLearn) {
            setMessage("Please fill all fields");
            return;
        }

        // Hashes the password before saving it in the database
        const hashedPassword = CryptoJS.SHA256(password).toString();

        // Create a new user profile
        const { error } = await supabase.from("profiles").insert([
            {
                name,
                email,
                password: hashedPassword,
                skill_offer: skillOffer,
                skill_learn: skillLearn,
            },
        ]);

        if (error) {
            setMessage("Error registering user");
            return;
        }

        setMessage("Registration successful! Redirecting to login...");

        // Redirects to login after successful registration
        setTimeout(() => {
            window.location.href = "/login";
        }, 1500);
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
            <form
                onSubmit={handleRegister}
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
            >
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Name"
                    className="w-full mb-3 p-2 border rounded text-black"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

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
                    className="w-full mb-3 p-2 border rounded text-black"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Skill you offer"
                    className="w-full mb-3 p-2 border rounded text-black"
                    value={skillOffer}
                    onChange={(e) => setSkillOffer(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Skill you want to learn"
                    className="w-full mb-4 p-2 border rounded text-black"
                    value={skillLearn}
                    onChange={(e) => setSkillLearn(e.target.value)}
                />

                <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
                    Register
                </button>

                {message && (
                    <p className="mt-4 text-center text-red-500">{message}</p>
                )}
            </form>
        </main>
    );
}