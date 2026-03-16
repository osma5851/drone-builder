import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
      <div className="text-center max-w-2xl px-4">
        <div className="text-8xl mb-6">🚁</div>
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Drone Builder
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          Design, assemble, and simulate your custom drone. Select parts, snap them together in 3D,
          and fly your creation.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/builder"
            className="bg-blue-600 hover:bg-blue-700 rounded-xl px-8 py-4 text-lg font-bold transition-all hover:scale-105"
          >
            Start Building
          </Link>
          <Link
            href="/simulator"
            className="bg-gray-800 hover:bg-gray-700 rounded-xl px-8 py-4 text-lg font-bold transition-all hover:scale-105 border border-gray-700"
          >
            Fly Simulator
          </Link>
          <Link
            href="/builds"
            className="bg-gray-800 hover:bg-gray-700 rounded-xl px-8 py-4 text-lg font-bold transition-all hover:scale-105 border border-gray-700"
          >
            My Builds
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            { icon: "🔲", title: "3 Frame Types", desc: "Quad, hex, racing" },
            { icon: "⚙️", title: "18 Parts", desc: "Motors, props, ESCs & more" },
            { icon: "⚡", title: "Live Physics", desc: "Real thrust calculations" },
          ].map((f) => (
            <div key={f.title} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
              <div className="text-3xl mb-2">{f.icon}</div>
              <div className="font-bold text-sm">{f.title}</div>
              <div className="text-xs text-gray-500 mt-1">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
