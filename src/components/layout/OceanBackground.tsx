'use client';

export function OceanBackground() {
  return (
    <>
      {/* Glow Orbs */}
      <div
        className="glow-orb"
        style={{ top: '10%', left: '15%', width: '400px', height: '400px', background: 'rgba(6,182,212,0.08)' }}
      />
      <div
        className="glow-orb"
        style={{ bottom: '20%', right: '10%', width: '500px', height: '500px', background: 'rgba(14,165,233,0.06)', animationDelay: '-4s', animationDuration: '10s' }}
      />
      <div
        className="glow-orb"
        style={{ top: '50%', left: '60%', width: '350px', height: '350px', background: 'rgba(99,102,241,0.04)', animationDelay: '-2s', animationDuration: '12s' }}
      />

      {/* Bubble Particles */}
      {[
        { left: '12%', size: 3, duration: 10, delay: 0 },
        { left: '28%', size: 2, duration: 12, delay: 3 },
        { left: '55%', size: 2.5, duration: 9, delay: 1.5 },
        { left: '72%', size: 2, duration: 11, delay: 5 },
        { left: '88%', size: 1.5, duration: 13, delay: 7 },
        { left: '40%', size: 2, duration: 10, delay: 4 },
      ].map((b, i) => (
        <div
          key={i}
          className="bubble"
          style={{
            left: b.left,
            bottom: '-10px',
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* Wave SVGs at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden pointer-events-none z-[1]">
        <svg className="wave-container wave-1 opacity-[0.07]" style={{ bottom: 0 }} viewBox="0 0 2400 40" preserveAspectRatio="none" height="40">
          <path d="M0,20 C200,35 400,5 600,20 C800,35 1000,5 1200,20 C1400,35 1600,5 1800,20 C2000,35 2200,5 2400,20 L2400,40 L0,40 Z" fill="currentColor" className="text-ocean-teal" />
        </svg>
        <svg className="wave-container wave-2 opacity-[0.05]" style={{ bottom: 0 }} viewBox="0 0 2400 40" preserveAspectRatio="none" height="40">
          <path d="M0,25 C150,10 350,35 600,22 C850,10 1050,35 1200,25 C1350,15 1550,35 1800,22 C2050,10 2250,35 2400,25 L2400,40 L0,40 Z" fill="currentColor" className="text-ocean-400" />
        </svg>
        <svg className="wave-container wave-3 opacity-[0.03]" style={{ bottom: 0 }} viewBox="0 0 2400 40" preserveAspectRatio="none" height="40">
          <path d="M0,15 C300,30 500,5 800,18 C1100,30 1300,5 1600,18 C1900,30 2100,5 2400,15 L2400,40 L0,40 Z" fill="currentColor" className="text-ocean-300" />
        </svg>
      </div>
    </>
  );
}
