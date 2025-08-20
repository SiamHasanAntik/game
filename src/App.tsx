import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Crown, Gamepad2, Rocket, Coins, Users, HelpCircle, LogIn, UserPlus, Search, Shield, Home } from "lucide-react";

// NOTE: This is a purely FRONT-END demo (no gambling, no payments). 
// Replace placeholder data and wire up your backend or third‑party providers as needed.

const sidebarItems = [
  { icon: Crown, label: "Exclusive" },
  { icon: Gamepad2, label: "Sports" },
  { icon: Coins, label: "Casino" },
  { icon: Rocket, label: "Slots" },
  { icon: Shield, label: "Table" },
  { icon: Users, label: "Fishing" },
];

const categories = [
  { key: "exclusive", label: "Exclusive" },
  { key: "sports", label: "Sports" },
  { key: "casino", label: "Casino" },
  { key: "slots", label: "Slots" },
  { key: "table", label: "Table" },
  { key: "fishing", label: "Fishing" },
  { key: "crash", label: "Crash" },
  { key: "arcade", label: "Arcade" },
  { key: "lottery", label: "Lottery" },
];

const providers = ["Sexy", "JILI", "EVO", "JDB", "FC", "Fa Chai", "Yellow Bat"]; 

const games = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  title: [
    "Money Wheel",
    "Fortune Gems",
    "Divas Ace",
    "Super Elements",
    "The King's Ace",
    "Golden Genie",
    "Sweet Bonanza",
    "Magic Ace",
    "Gates of Olympus",
    "Piggy Bank",
  ][i],
}));

function TopBar() {
  return (
    <div className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0F1115]/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-lime-500 to-emerald-500 text-black font-bold">bj</div>
          <span className="text-sm text-white/70">|</span>
          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#slots">Slots</a>
            <a className="hover:text-white" href="#casino">Casino</a>
          </nav>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden items-center md:flex">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-white/50" />
            <input
              placeholder="Search games"
              className="w-56 rounded-lg border border-white/10 bg-white/5 px-8 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>
          <Button variant="ghost" className="text-white hover:bg-white/10"><LogIn className="mr-2 h-4 w-4"/>Log in</Button>
          <Button className="bg-emerald-500 text-black hover:bg-emerald-400"><UserPlus className="mr-2 h-4 w-4"/>Sign up</Button>
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-56px)] w-16 flex-col items-center gap-4 border-r border-white/10 bg-[#0C0E12]/80 p-2 md:flex">
      {sidebarItems.map((s, idx) => (
        <button key={idx} className="group flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10">
          <s.icon className="h-5 w-5 text-white/70 group-hover:text-white" />
        </button>
      ))}
    </aside>
  );
}

function Banner() {
  return (
    <div className="relative">
      <div className="grid gap-4 md:grid-cols-3">
        {["The Hundred", "CPL Falcons vs Riders", "Patriots vs Royals"].map((t, i) => (
          <div key={i} className="relative h-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-tr from-fuchsia-500/30 via-indigo-500/30 to-emerald-500/30 p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.1),transparent_50%)]" />
            <div className="relative flex h-full items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/70">Event</p>
                <h3 className="text-xl font-semibold text-white">{t}</h3>
                <p className="text-white/60">22 Aug 2025 • 05:00</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" className="rounded-full border border-white/10 bg-black/20 p-2 hover:bg-white/10"><ChevronLeft className="h-4 w-4"/></Button>
                <Button variant="ghost" className="rounded-full border border-white/10 bg-black/20 p-2 hover:bg-white/10"><ChevronRight className="h-4 w-4"/></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryTabs() {
  return (
    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2">
      {categories.map((c, i) => (
        <button key={c.key} className={`rounded-xl border px-4 py-2 text-sm ${i === 0 ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"}`}>
          {c.label}
        </button>
      ))}
    </div>
  );
}

function ProviderRow() {
  return (
    <div className="no-scrollbar flex items-center gap-3 overflow-x-auto">
      {providers.map((p, i) => (
        <div key={i} className="flex min-w-40 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
          {p}
        </div>
      ))}
    </div>
  );
}

function GameCard({ title }: { title: string }) {
  return (
    <Card className="group overflow-hidden rounded-2xl border-white/10 bg-white/5">
      <CardContent className="p-0">
        <div className="relative h-40 w-full bg-gradient-to-br from-amber-400/20 via-purple-400/20 to-cyan-400/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-md bg-black/40 px-2 py-1 text-xs text-white/80">Artwork</span>
          </div>
        </div>
        <div className="flex items-center justify-between p-3">
          <div>
            <p className="text-sm font-medium text-white">{title}</p>
            <p className="text-xs text-white/60">Provider • bj</p>
          </div>
          <Button size="sm" className="rounded-full bg-emerald-500 text-black hover:bg-emerald-400">Play</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 pt-8">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-lime-500 to-emerald-500 text-black font-bold">bj</div>
            <span className="text-sm">Baji‑style</span>
          </div>
          <p className="text-sm text-white/60">This is a demo UI for an online gaming portal. No real‑money features included.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">About</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>About Us</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Responsible Gaming</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Features</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Promotions</li>
            <li>VIP Club</li>
            <li>Referral</li>
            <li>Brand Ambassadors</li>
            <li>App Download</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Help</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>FAQ</li>
            <li>Forum</li>
            <li>Support</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
        <p>© {new Date().getFullYear()} Demo Gaming Portal</p>
        <div className="flex items-center gap-2">
          <Home className="h-4 w-4"/>
          <span>Bangladesh (UI demo)</span>
        </div>
      </div>
    </footer>
  );
}

export default function CasinoLandingClone() {
  return (
    <div className="min-h-screen bg-[#0B0D11] text-white">
      <TopBar />
      <div className="mx-auto flex max-w-7xl gap-0 md:gap-6">
        <Sidebar />
        <main className="flex-1 px-4 pb-16 pt-6">
          <Banner />

          <section className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Featured Games</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" className="rounded-full border border-white/10 bg-white/5 p-2 hover:bg-white/10"><ChevronLeft className="h-4 w-4"/></Button>
                <Button variant="ghost" className="rounded-full border border-white/10 bg-white/5 p-2 hover:bg-white/10"><ChevronRight className="h-4 w-4"/></Button>
              </div>
            </div>
            <CategoryTabs />
            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {games.map((g) => (
                <GameCard key={g.id} title={g.title} />
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h3 className="mb-3 text-lg font-semibold">Provider</h3>
            <ProviderRow />
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
