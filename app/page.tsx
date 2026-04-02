export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center p-10">
      <h1 className="text-5xl font-bold mb-6">Skillzilla</h1>

      <p className="text-lg mb-8 max-w-2xl">
        Skillzilla is a peer-to-peer skill sharing platform where users can
        offer skills they know and learn skills they need from others through
        direct connection and communication.
      </p>

      <div className="flex gap-4">
        <a
          href="/register"
          className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
        >
          Get Started
        </a>

        <a
          href="/login"
          className="border border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition"
        >
          Login
        </a>
      </div>
    </main>
  );
}