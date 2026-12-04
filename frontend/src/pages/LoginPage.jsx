import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Code2,
  Eye,
  EyeOff,
  Gauge,
  KeyRound,
  LockKeyhole,
  Loader2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { loginUser } from "../services/authService";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const onboardingSteps = [
  {
    icon: Sparkles,
    title: "Create your workspace",
    text: "Sign up with your work email in under a minute.",
  },
  {
    icon: KeyRound,
    title: "Issue your first API key",
    text: "Generate scoped keys for each service or team.",
  },
  {
    icon: Gauge,
    title: "Set limits and monitor traffic",
    text: "Enforce rate limits and watch usage in real time.",
  },
];

const highlights = [
  { icon: Activity, label: "Real-time monitoring" },
  { icon: ShieldCheck, label: "Secure key management" },
];

function getFieldError(field, value) {
  if (field === "email") {
    const email = value.trim();
    if (!email) return "Email is required.";
    if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  }
  if (field === "password" && !value) return "Password is required.";
  return "";
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const errors = {
    email: getFieldError("email", values.email),
    password: getFieldError("password", values.password),
  };

  const visibleError = (field) => (touched[field] ? errors[field] : "");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (serverError) setServerError("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setTouched({ email: true, password: true });

    if (errors.email || errors.password) return;

    try {
      setSubmitting(true);
      await loginUser({
        email: values.email.trim(),
        password: values.password,
      });
      navigate("/", { replace: true });
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (invalid) =>
    `flex h-11 items-center gap-3 rounded-lg border bg-background px-3 transition focus-within:ring-2 focus-within:ring-primary/20 ${
      invalid
        ? "border-rose-500/60 focus-within:border-rose-500"
        : "border-card-border focus-within:border-primary"
    }`;

  const emailError = visibleError("email");
  const passwordError = visibleError("password");

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-highlight/10 blur-[120px]" />

      <div className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-2xl border border-card-border bg-card shadow-2xl shadow-black/40 lg:grid-cols-[1.05fr_1fr]">
        {/* Left: brand and onboarding */}
        <aside className="hidden flex-col justify-between border-r border-card-border bg-gradient-to-br from-[#1B1429] to-background p-10 lg:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white shadow-lg shadow-primary/25">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-base font-semibold text-white">ApiPilot</p>
                <p className="text-xs text-text-secondary">
                  API Management Platform
                </p>
              </div>
            </div>

            <h1 className="mt-12 text-3xl font-semibold leading-tight tracking-tight text-white">
              Your APIs, one control center.
            </h1>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              New to ApiPilot? Get set up in three steps.
            </p>

            <ol className="mt-8 space-y-2">
              {onboardingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="group flex cursor-default items-start gap-4 rounded-xl border border-transparent p-3 transition hover:border-card-border hover:bg-white/[0.03]"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-violet-300 transition group-hover:bg-primary/20">
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        <span className="mr-1.5 text-text-secondary">
                          {index + 1}.
                        </span>
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex flex-wrap gap-2">
            {highlights.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-white/[0.02] px-3 py-1.5 text-xs text-text-secondary"
              >
                <Icon size={13} className="text-violet-300" />
                {label}
              </span>
            ))}
          </div>
        </aside>

        {/* Right: form */}
        <main className="flex flex-col justify-center p-6 sm:p-10">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
              <Code2 size={18} />
            </div>
            <span className="text-base font-semibold text-white">ApiPilot</span>
          </div>

          <header>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Sign in
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Access your API workspace.
            </p>
          </header>

          {successMessage && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
            >
              <CheckIcon />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-medium text-text-secondary"
              >
                Work email
              </label>
              <div className={fieldClass(Boolean(emailError))}>
                <Mail size={16} className="shrink-0 text-text-secondary" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? "email-error" : undefined}
                  className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-[#777386]"
                />
              </div>
              {emailError && (
                <p id="email-error" className="mt-1.5 text-xs text-rose-400">
                  {emailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-medium text-text-secondary"
                >
                  Password
                </label>
              </div>
              <div className={fieldClass(Boolean(passwordError))}>
                <LockKeyhole
                  size={16}
                  className="shrink-0 text-text-secondary"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={
                    passwordError ? "password-error" : undefined
                  }
                  className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-[#777386]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="shrink-0 rounded-md p-1 text-text-secondary transition hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordError && (
                <p id="password-error" className="mt-1.5 text-xs text-rose-400">
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex cursor-pointer items-center gap-2 text-text-secondary">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 accent-primary"
                />
                Keep me signed in
              </label>
            </div>

            {serverError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
              >
                <span>{serverError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-white shadow-lg shadow-primary/20 transition hover:bg-violet-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-card-border" />
            <span className="text-[11px] uppercase tracking-wider text-[#777386]">
              New here?
            </span>
            <div className="h-px flex-1 bg-card-border" />
          </div>

          <Link
            to="/sign-up"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-card-border text-sm font-medium text-white transition hover:border-primary/50 hover:bg-primary/5"
          >
            Create a free account
          </Link>

          <p className="mt-8 flex items-center justify-center gap-1.5 text-[11px] text-text-secondary">
            <ShieldCheck size={13} />
            Your session is encrypted end to end
          </p>
        </main>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="mt-0.5 h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
