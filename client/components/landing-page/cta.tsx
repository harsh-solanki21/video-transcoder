"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Cta = () => {
  return (
    <section id="get-started" className="container mx-auto px-4 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-transparent p-8 md:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Start transcoding in minutes
          </h3>
          <p className="mt-3 text-white/75">
            Create an account and get free credits to try AV1, HEVC, HLS/DASH,
            thumbnails, and more.
          </p>

          <form
            className="mt-6 flex flex-col items-center gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! We'll be in touch shortly.");
            }}
          >
            <Input
              type="email"
              required
              placeholder="you@company.com"
              className="w-full max-w-sm border-white/15 bg-black/40 text-white placeholder:text-white/50"
            />
            <Button className="w-full sm:w-auto bg-emerald-500 text-black hover:bg-emerald-400">
              Get free credits
            </Button>
          </form>

          <p className="mt-2 text-xs text-white/60">No credit card required.</p>
        </div>
      </div>
    </section>
  );
};

export default Cta;
