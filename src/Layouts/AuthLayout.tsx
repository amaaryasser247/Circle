// src/Layouts/AuthLayout.tsx
import { useContext } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Languages, Moon, Sun } from "lucide-react";
import { LanguageContext } from "../contexts/LanguageContext";
import { ThemeContext } from "../contexts/ThemeContext";

// Used only if the current path name is not recognised
const FALLBACK_SIGNUP_PATH = "/signup";

// Maps each auth route name to its counterpart
const OTHER: Record<string, string> = {
  signin: "signup",
  "sign-in": "sign-up",
  login: "register",
  signup: "signin",
  "sign-up": "sign-in",
  register: "login",
};
const SIGNUP_NAMES = ["signup", "sign-up", "register"];

const features = [
  { title: "Connect instantly", text: "Chat and share moments with friends." },
  { title: "Share your world", text: "Post photos, stories and updates." },
  { title: "Discover people", text: "Find communities that match your interests." },
];

const columns = [
  {
    offset: "",
    users: [
      { name: "Sara", initial: "S", faded: true },
      { name: "Omar", initial: "O", faded: false },
    ],
  },
  {
    offset: "mt-8",
    users: [
      { name: "Nour", initial: "N", faded: false },
      { name: "Ali", initial: "A", faded: true },
    ],
  },
  {
    offset: "",
    users: [
      { name: "Mona", initial: "M", faded: true },
      { name: "Youssef", initial: "Y", faded: false },
    ],
  },
];

export default function AuthLayout() {
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useContext(LanguageContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Build the link from the current URL so it always matches the router
  const segments = pathname.split("/").filter(Boolean);
  const last = (segments[segments.length - 1] ?? "").toLowerCase();
  const isSignup = SIGNUP_NAMES.includes(last);
  const counterpart = OTHER[last];
  const switchPath = counterpart
    ? "/" + [...segments.slice(0, -1), counterpart].join("/")
    : FALLBACK_SIGNUP_PATH;

  return (
    <div className="grid min-h-screen bg-sky-50 text-slate-900 lg:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="relative hidden overflow-hidden bg-linear-to-br from-sky-500 via-sky-600 to-blue-600 text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        {/* Dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glows */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl font-bold text-sky-600 shadow-lg shadow-sky-900/20 ring-4 ring-white/20">
            C
          </div>
          <span className="text-2xl font-bold tracking-tight">Circle</span>
        </div>

        {/* Cluster + Headline + features */}
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-10">
          {/* People cluster with orbit rings */}
          <div className="relative flex justify-center gap-4 py-2">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-88 w-88 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-128 w-lg -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-176 w-176 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

            {columns.map((col, i) => (
              <div key={i} className={`relative flex flex-col gap-4 ${col.offset}`}>
                {col.users.map((u) => (
                  <div
                    key={u.name}
                    className={`flex w-20 flex-col items-center gap-1.5 rounded-2xl border border-white/25 bg-white/15 px-2 py-3 shadow-xl shadow-sky-900/10 backdrop-blur-md ${
                      u.faded ? "opacity-50" : ""
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-sky-600 shadow-md">
                      {u.initial}
                    </span>
                    <span className="text-xs font-medium text-white/90">
                      {u.name}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Stay close to the people who matter.
            </h1>
            <p className="mt-4 text-lg text-sky-50/90">
              Join Circle to share moments, follow friends and talk about what
              you love.
            </p>

            <ul className="mt-8 space-y-5">
              {features.map((f) => (
                <li key={f.title} className="border-l-2 border-white/40 pl-4">
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-sm text-sky-50/80">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer (centered) */}
        <p className="relative z-10 text-center text-sm text-sky-50/80">
          © {new Date().getFullYear()} Circle. All rights reserved.
        </p>
      </div>

      {/* Right Side - Auth Content */}
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-b from-sky-50 via-white to-sky-100/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 px-6 py-10 sm:px-12">
        <div className="absolute end-4 top-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            title={lang === "en" ? "التبديل للعربية" : "Switch to English"}
            className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2.5 text-xs font-bold text-slate-700 shadow-xs backdrop-blur transition hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Languages size={14} />
            <span>{t("switchLangLabel")}</span>
          </button>

          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label="Toggle dark mode"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-xs backdrop-blur transition hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-amber-400 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
        {/* Orbit arcs + glows */}
        <div className="pointer-events-none absolute -bottom-72 left-1/2 h-144 w-xl -translate-x-1/2 rounded-full border border-sky-200/70" />
        <div className="pointer-events-none absolute -bottom-96 left-1/2 h-208 w-208 -translate-x-1/2 rounded-full border border-sky-200/50" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

        {/* Mobile logo (branding side is hidden) */}
        <div className="relative z-10 mb-8 flex items-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-lg font-bold text-white shadow-lg shadow-sky-600/30">
            C
          </div>
          <span className="text-2xl font-bold tracking-tight text-sky-700">
            Circle
          </span>
        </div>

        {/* Auth card (all form labels forced to black) */}
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-white bg-white/80 p-8 text-slate-900 shadow-2xl shadow-sky-200/60 ring-1 ring-sky-100 backdrop-blur-xl sm:p-10 [&_label]:text-slate-900! dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:shadow-none dark:ring-slate-800 dark:[&_label]:text-slate-100!">
          <Outlet />

          {/* Switch between Signin / Signup */}
          <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            {isSignup ? t("alreadyHaveAccount") : t("dontHaveAccount")}
            <Link
              to={switchPath}
              className="font-semibold text-sky-600 transition hover:text-sky-700 hover:underline"
            >
              {isSignup ? t("signInLink") : t("signUpLink")}
            </Link>
          </div>
        </div>

        {/* Footer for mobile (branding side is hidden) */}
        <p className="relative z-10 mt-8 text-center text-sm text-slate-500 lg:hidden">
          © {new Date().getFullYear()} Circle. All rights reserved.
        </p>
      </div>
    </div>
  );
}