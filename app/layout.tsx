import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Skillzilla",
  description: "Skill exchange platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <nav style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
          <Link href="/" style={{ marginRight: "20px" }}>Home</Link>
          <Link href="/login" style={{ marginRight: "20px" }}>Login</Link>
          <Link href="/register" style={{ marginRight: "20px" }}>Register</Link>
          <Link href="/users" style={{ marginRight: "20px" }}>Users</Link>
          <Link href="/chat">Chat</Link>
        </nav>

        {children}

        <nav className="flex justify-between items-center px-8 py-4 bg-white/20 backdrop-blur-md text-white">
          <h1 className="text-xl font-bold">Skillzilla</h1>

          <div className="space-x-6">
            <a href="/" className="hover:underline">Home</a>
            <a href="/login" className="hover:underline">Login</a>
            <a href="/register" className="hover:underline">Register</a>
            <a href="/users" className="hover:underline">Users</a>
            <a href="/chat" className="hover:underline">Chat</a>
          </div>
        </nav>

      </body>
    </html>
  );
}
