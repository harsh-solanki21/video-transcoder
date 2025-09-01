import { Card, CardContent } from "@/components/ui/card";
import {
  CloudDownloadIcon,
  CloudIcon,
  CpuIcon,
  GaugeIcon,
  LayersIcon,
  ShieldIcon,
} from "@/assets/icons";
import React from "react";

const items = [
  {
    icon: GaugeIcon,
    title: "Blazing Performance",
    desc: "GPU-accelerated pipelines deliver up to 30× faster transcodes with smart parallelization.",
  },
  {
    icon: LayersIcon,
    title: "ABR Ladder",
    desc: "Automatic bitrate ladder generation for HLS/DASH with scene-aware quality targeting.",
  },
  {
    icon: CloudIcon,
    title: "Global Delivery",
    desc: "Integrate with your CDN and object storage to ship segments worldwide instantly.",
  },
  {
    icon: ShieldIcon,
    title: "Secure by Default",
    desc: "Signed URLs, DRM-ready packaging, and compliance controls baked in.",
  },
  {
    icon: CpuIcon,
    title: "Modern Codecs",
    desc: "Efficient encodes across AV1, HEVC, H.264, and VP9 to match your audience and devices.",
  },
  {
    icon: CloudDownloadIcon,
    title: "Developer-First",
    desc: "Clean REST and webhooks, with predictable pricing and great DX.",
  },
];

const FeatureGrid = () => {
  return (
    <section id="features" className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Why Transcoder
        </h2>
        <p className="mt-3 text-white/70">
          Production-grade encoding, built for speed, quality, and simplicity.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon, title, desc }) => (
          <Card key={title} className="border-white/10 bg-white/5">
            <CardContent className="flex gap-4 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/20 ring-1 ring-emerald-400/40">
                {React.createElement(icon, {
                  className: "h-6 w-6 text-emerald-300",
                })}
              </div>
              <div>
                <h3 className="text-lg font-medium text-white">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
