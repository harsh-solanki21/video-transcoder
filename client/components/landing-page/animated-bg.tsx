const AnimatedBg = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Radial glow accents */}
      <div
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(16,185,129,0.5), transparent)",
        }}
      />
      <div
        className="absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.45), transparent)",
        }}
      />
      <div
        className="absolute bottom-[-120px] left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-[48px] blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(closest-side, rgba(6,182,212,0.35), transparent)",
        }}
      />

      {/* Subtle grid to evoke a timeline */}
      <div
        className="absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          backgroundPosition: "center center",
        }}
      />

      {/* Timeline ticks band */}
      <div
        className="absolute left-0 right-0 top-[25%] h-28 opacity-20 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(255,255,255,0.5) 0 2px, transparent 2px 20px)",
        }}
      />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
    </div>
  );
};

export default AnimatedBg;
