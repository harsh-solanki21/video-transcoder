import type React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AnimatedBg from "@/components/landing-page/animated-bg";
import Header from "@/components/landing-page/header";
import FeatureGrid from "@/components/landing-page/feature-grid";
import Cta from "@/components/landing-page/cta";
import Footer from "@/components/landing-page/footer";
import { MiniCard, Spec, Step } from "@/components/landing-page/blocks";
import {
  LayersIcon,
  SquarePlayIcon,
  UploadIcon,
  VideoIcon,
} from "@/assets/icons";

const Page = () => {
  return (
    <div className="min-h-[100dvh] bg-black text-white">
      <Header />
      <main>
        <section className="relative">
          <AnimatedBg />
          <div className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                New: AV1 presets optimized for OTT
              </div>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Lightning-fast video transcoding for web, mobile, and OTT
              </h1>
              <p className="mt-4 max-w-xl text-white/75">
                Encode once, deliver everywhere. Generate streaming-ready
                HLS/DASH renditions, thumbnails, and captions with a single API
                call.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="bg-emerald-500 text-black hover:bg-emerald-400"
                >
                  <Link href="/auth/signin">Start free</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="#features">See features</Link>
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="secondary" className="bg-white/10 text-white">
                  H.264
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  HEVC (H.265)
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  AV1
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  VP9
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  HLS
                </Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">
                  DASH
                </Badge>
              </div>
            </div>

            {/* Right visual: product vibe card */}
            <div className="relative z-10">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-500/20 ring-1 ring-emerald-400/40">
                    <VideoIcon className="stroke-green-300 w-6 h-6" />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Upload and Transcode</p>
                    <p className="text-white/60">Kick off a job in seconds</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
                  <Spec label="Codec" value="AV1" />
                  <Spec label="Preset" value="VOD-HQ" />
                  <Spec label="Audio" value="AAC 128k" />
                  <Spec label="Outputs" value="HLS (6 renditions)" />
                  <Spec label="Thumbnails" value="every 10s" />
                  <Spec label="Captions" value="WebVTT" />
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <MiniCard
                    icon={<UploadIcon className="h-4 w-4 text-emerald-300" />}
                    title="Upload"
                    desc="S3, GCS, URL, or direct"
                  />
                  <MiniCard
                    icon={
                      <SquarePlayIcon className="h-4 w-4 text-emerald-300" />
                    }
                    title="Transcode"
                    desc="GPU‑accelerated"
                  />
                  <MiniCard
                    icon={<LayersIcon className="h-4 w-4 text-emerald-300" />}
                    title="Deliver"
                    desc="HLS/DASH"
                  />
                </div>

                <div className="mt-5 rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-xs text-white/80">
                  <p className="text-emerald-300">curl</p>
                  <pre className="whitespace-pre-wrap">
                    {
                      'POST https://api.transcoder.dev/jobs\n{\n  "input": "s3://bucket/video.mp4",\n  "outputs": { "hls": { "codec": "av1", "ladder": "auto" } }\n}'
                    }
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeatureGrid />

        {/* Supported formats */}
        <section id="formats" className="container mx-auto px-4 pb-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Built for today’s formats
            </h2>
            <p className="mt-3 text-white/70">
              Choose the right codec for your audience with simple, sensible
              defaults.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
            {[
              "AV1",
              "HEVC (H.265)",
              "H.264/AVC",
              "VP9",
              "HLS",
              "MPEG‑DASH",
              "WebVTT",
              "Thumbnails",
              "Animated GIF/MP4",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Simple workflow */}
        <section
          id="workflow"
          className="container mx-auto grid gap-6 px-4 py-16 sm:grid-cols-3"
        >
          <Step
            number="01"
            title="Upload"
            desc="Send files from storage or direct upload. We ingest and validate automatically."
          />
          <Step
            number="02"
            title="Transcode"
            desc="GPU‑accelerated encoding with smart presets and automatic ABR generation."
          />
          <Step
            number="03"
            title="Deliver"
            desc="Stream via your CDN with signed URLs and instant cacheability."
          />
        </section>

        <Cta />
      </main>

      <Footer />
    </div>
  );
};

export default Page;
