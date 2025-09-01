import React from "react";

type SpecProps = {
  label: string;
  value: string;
};

type MiniCardProps = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

type StepProps = {
  number: string;
  title: string;
  desc: string;
};

const Spec = ({ label, value }: Readonly<SpecProps>) => {
  return (
    <div className="rounded-lg border border-white/10 bg-black/30 p-3">
      <p className="text-xs uppercase tracking-wide text-white/50">{label}</p>
      <p className="mt-1 text-sm text-white">{value}</p>
    </div>
  );
};

const MiniCard = ({ icon, title, desc }: Readonly<MiniCardProps>) => {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <div className="flex items-center gap-2 text-white">
        <div className="text-emerald-300">{icon}</div>
        <p className="font-medium">{title}</p>
      </div>
      <p className="mt-1 text-xs text-white/70">{desc}</p>
    </div>
  );
};

const Step = ({ number, title, desc }: Readonly<StepProps>) => {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
      <p className="text-sm text-white/50">{number}</p>
      <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-white/70">{desc}</p>
    </div>
  );
};

export { Spec, MiniCard, Step };
