"use client";

import { useAuth } from "@/lib/auth-context";
import { Sparkles, ArrowRight, Award, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function WelcomeBanner() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 18) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }
  }, []);

  return (
    <div className="relative overflow-hidden bg-linear-to-r from-primary via-primary/95 to-primary/90 text-primary-foreground border border-border/10 p-6 sm:p-8 rounded-xl shadow-lg animate-scaleIn">
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-20" />
      
      {/* Decorative Gradient Orb */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Left Column: Greeting & Info */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/25 border border-accent/30 text-accent-foreground text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse-soft" />
              Nexus Club Member
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">
              {greeting}, <span className="font-medium text-white">{user?.name || "Guest"}</span>
            </h2>
            <p className="text-sm text-primary-foreground/70 max-w-md font-light leading-relaxed">
              Discover curated, timeless garments designed with absolute intention. Enjoy complimentary priority shipping on all orders this week.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-all font-medium text-sm px-5 py-2.5 rounded-lg shadow-sm hover:translate-x-0.5"
            >
              Explore New Arrivals
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Mini Membership Card */}
        <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/15 p-5 rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              <span className="text-xs uppercase tracking-widest text-primary-foreground/90 font-semibold">Tier Status</span>
            </div>
            <span className="text-[10px] uppercase bg-white/20 px-2 py-0.5 rounded font-mono">Platinum</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-primary-foreground/80">
              <span>Loyalty Points</span>
              <span className="font-semibold text-white">2,450 / 5,000 PTS</span>
            </div>
            <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-accent h-full rounded-full transition-all duration-500" 
                style={{ width: "49%" }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-primary-foreground/60 border-t border-white/10 pt-3">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            <span>Premium member benefits active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
