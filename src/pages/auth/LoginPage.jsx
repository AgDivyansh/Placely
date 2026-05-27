import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react";
import { Button, Input, Card } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { PageTransition } from "@/components/feedback/PageTransition";
import { useAuth } from "@/store/hooks";
import { useToast } from "@/context/ToastContext";
import { DEMO_CREDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { role: actualRole } = await login({ email, password, requestedRole: role });
      toast.success("Welcome back", `Logged in as ${actualRole}.`);
      const from = location.state?.from?.pathname;
      navigate(from || (actualRole === "admin" ? "/admin" : "/dashboard"), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    const creds = role === "admin" ? DEMO_CREDS.admin : DEMO_CREDS.student;
    setEmail(creds.email);
    setPassword("placely2026");
  };

  return (
    <PageTransition className="min-h-screen flex">
      {/* Left: branded panel */}
      <div className="hidden lg:flex w-1/2 bg-ink relative overflow-hidden">
        {/* Editorial accent gradient */}
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background: "radial-gradient(circle at 30% 80%, var(--accent) 0%, transparent 50%), radial-gradient(circle at 80% 20%, #2C5BB8 0%, transparent 50%)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(245,241,232,0.4) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 p-12 flex flex-col w-full">
          <Logo size="lg" />

          <div className="flex-1 flex flex-col justify-center max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="display-heading text-5xl text-bg leading-[1.05]"
            >
              Placement,<br />
              <em className="text-accent not-italic font-display italic">reimagined.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-bg/70 leading-relaxed"
            >
              One unified workspace for jobs, applications, and verified alumni mentorship.
              No more lost emails, no more Excel sheets.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 space-y-4"
            >
              {[
                { icon: Sparkles, label: "Eligibility engine", desc: "Real-time qualification check across all jobs" },
                { icon: Users, label: "Verified alumni", desc: "Mentor calls with seniors at top companies" },
                { icon: TrendingUp, label: "Analytics", desc: "Live placement insights for TPOs" },
              ].map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg glass border border-bg/10 flex items-center justify-center shrink-0">
                    <f.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-bg">{f.label}</p>
                    <p className="text-xs text-bg/60">{f.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="text-xs text-bg/40">
            © 2026 Placely · Bengaluru, India
          </div>
        </div>
      </div>

      {/* Right: login form */}
      <div className="w-full lg:w-1/2 flex flex-col bg-bg">
        <div className="flex items-center justify-between p-6">
          <Logo className="lg:hidden" />
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <Card elevated className="w-full max-w-md">
            <Card.Body className="p-8">
              <h2 className="display-heading text-3xl text-ink">Welcome back</h2>
              <p className="text-sm text-ink-2 mt-1.5">Sign in to continue to Placely</p>

              {/* Role toggle */}
              <div className="mt-7 flex bg-surface-tint rounded-lg p-1">
                {["student", "admin"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={cn(
                      "flex-1 h-9 rounded-md text-sm font-medium capitalize transition-all",
                      role === r
                        ? "bg-surface text-ink shadow-sm"
                        : "text-ink-3 hover:text-ink-2"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@college.edu"
                  leftIcon={Mail}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={error && !email ? "Email required" : ""}
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  leftIcon={Lock}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="text-xs text-danger">{error}</p>}

                <Button
                  type="submit"
                  size="lg"
                  loading={loading}
                  rightIcon={ArrowRight}
                  className="w-full"
                >
                  Sign in as {role}
                </Button>
              </form>

              <div className="mt-5 p-3 rounded-lg bg-surface-tint border border-border">
                <p className="text-[11px] text-ink-3 uppercase tracking-widest font-semibold">
                  Demo credentials
                </p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-ink-2 font-mono">
                    {role === "admin" ? DEMO_CREDS.admin.email : DEMO_CREDS.student.email}
                  </p>
                  <Button variant="link" size="sm" onClick={fillDemo}>Fill</Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
