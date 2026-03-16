import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Drone Builder — Design & Simulate Custom Drones",
  description: "Build, assemble, and simulate custom drones in 3D. Select parts, snap them together, and fly your creation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950`}>
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur border-b border-gray-800 px-4 py-2 flex items-center gap-4">
          <Link href="/" className="font-bold text-white flex items-center gap-2">
            <span className="text-xl">🚁</span>
            <span>Drone Builder</span>
          </Link>
          <div className="flex gap-2 ml-4">
            {[
              { href: "/builder", label: "Builder" },
              { href: "/simulator", label: "Simulator" },
              { href: "/builds", label: "Builds" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-400 hover:text-white px-3 py-1 rounded-lg hover:bg-gray-800 transition-colors text-sm"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="pt-[49px]">{children}</div>
      </body>
    </html>
  );
}
