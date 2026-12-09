// src/pages/Notfound.tsx
import { Link, useNavigate } from "react-router-dom";

const bars = [
  "#7DD3FC",
  "#38BDF8",
  "#0EA5E9",
  "#3B82F6",
  "#1D4ED8",
  "#1E3A8A",
  "#0F172A",
];

function RetroTV() {
  const barWidth = 226 / bars.length;

  return (
    <svg
      viewBox="0 0 480 400"
      role="img"
      aria-label="Television showing 404"
      className="nf-bob h-auto w-full max-w-md drop-shadow-xl"
    >
      <defs>
        <clipPath id="nf-screen">
          <rect x="112" y="182" width="226" height="126" rx="10" />
        </clipPath>
        <linearGradient id="nf-strip" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F1F5F9" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="250" cy="368" rx="175" ry="20" fill="#0F172A" opacity="0.14" />

      {/* Feet */}
      <rect x="110" y="336" width="46" height="18" rx="6" fill="#0F172A" />
      <rect x="324" y="336" width="46" height="18" rx="6" fill="#0F172A" />

      {/* Handle */}
      <rect x="190" y="90" width="100" height="20" rx="10" fill="#0F172A" />

      {/* Body */}
      <rect
        x="60"
        y="110"
        width="360"
        height="232"
        rx="28"
        fill="#F0F9FF"
        stroke="#0F172A"
        strokeWidth="3"
      />
      {/* Top band */}
      <path
        d="M60 138 a28 28 0 0 1 28-28 H392 a28 28 0 0 1 28 28 V152 H60 Z"
        fill="#0EA5E9"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Screen bezel */}
      <rect
        x="98"
        y="168"
        width="254"
        height="154"
        rx="20"
        fill="#BAE6FD"
        stroke="#0F172A"
        strokeWidth="3"
      />

      {/* Screen content */}
      <g clipPath="url(#nf-screen)">
        {bars.map((color, i) => (
          <rect
            key={color}
            x={112 + i * barWidth}
            y="182"
            width={barWidth + 0.5}
            height="126"
            fill={color}
          />
        ))}
        <rect x="112" y="288" width="226" height="20" fill="url(#nf-strip)" />
        {/* Glare */}
        <path d="M112 182 H190 L140 308 H112 Z" fill="#FFFFFF" opacity="0.14" />
      </g>

      {/* 404 label */}
      <rect x="150" y="226" width="150" height="42" rx="3" fill="#0F172A" />
      <text
        x="225"
        y="257"
        textAnchor="middle"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="28"
        fontWeight="700"
        letterSpacing="12"
        fill="#FFFFFF"
      >
        404
      </text>

      {/* Control panel: knobs */}
      <circle cx="386" cy="198" r="19" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <circle cx="386" cy="198" r="9" fill="#0EA5E9" stroke="#0F172A" strokeWidth="2" />
      <circle cx="386" cy="246" r="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />

      {/* Vents */}
      {[284, 296, 308].map((y) => (
        <rect
          key={y}
          x="368"
          y={y}
          width="36"
          height="6"
          rx="3"
          fill="#0F172A"
        />
      ))}
    </svg>
  );
}

export default function Notfound() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-sky-50 via-white to-sky-100/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <style>{`
        @keyframes nf-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes nf-pop {
          from { opacity: 0; transform: scale(.94) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .nf-bob { animation: nf-bob 5s ease-in-out infinite; }
        .nf-pop { animation: nf-pop .6s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .nf-bob, .nf-pop { animation: none; }
        }
      `}</style>

      {/* Background glows + orbit rings */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-72 left-1/2 h-144 w-xl -translate-x-1/2 rounded-full border border-sky-200/70" />
      <div className="pointer-events-none absolute -bottom-96 left-1/2 h-208 w-208 -translate-x-1/2 rounded-full border border-sky-200/50" />

      {/* Content */}
      <main className="nf-pop relative z-10 mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-6">
        <div className="flex justify-center">
          <RetroTV />
        </div>

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="select-none text-6xl font-bold leading-none tracking-tighter text-slate-900 sm:text-7xl dark:text-white">
            Oops!
          </h1>

          <h2 className="mt-4 max-w-sm text-2xl font-semibold leading-snug tracking-tight text-slate-400 sm:text-3xl">
            We couldn&apos;t find the page you were looking for
          </h2>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-3 text-center font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-700/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Back to Home
            </Link>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full border border-slate-300 bg-white/60 px-8 py-3 font-semibold text-slate-700 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              Go Back
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}