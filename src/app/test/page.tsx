export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neon-pink to-neon-purple flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-glow-pink">
        <h1 className="text-4xl font-bold text-neon-pink mb-4">
          Tailwind Test
        </h1>
        <p className="text-gray-600 mb-4">
          If you can see pink/purple gradient and styled text, Tailwind is working!
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-neon-pink text-white rounded-lg hover:bg-neon-pink-dark">
            Test Button
          </button>
          <button className="px-6 py-3 border-2 border-neon-purple text-neon-purple rounded-lg">
            Outline Button
          </button>
        </div>
      </div>
    </div>
  );
}
