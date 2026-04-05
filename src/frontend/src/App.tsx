import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { useQuery } from "@tanstack/react-query";
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Home,
  Lightbulb,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  Play,
  RefreshCw,
  User,
  Video,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ContentType, Medium } from "./backend";
import type { Chapter } from "./backend";
import { getDemoChapters } from "./data/demoContent";
import { useActor } from "./hooks/useActor";

// ── Session helpers ────────────────────────────────────────────────────

const PS_SESSION_KEY = "ps_current_user";

function getSessionUser(): string | null {
  return localStorage.getItem(PS_SESSION_KEY);
}
function setSessionUser(userId: string) {
  localStorage.setItem(PS_SESSION_KEY, userId);
}
function clearSessionUser() {
  localStorage.removeItem(PS_SESSION_KEY);
}

// ── Types ──────────────────────────────────────────────────────────────

type Screen =
  | "splash"
  | "login"
  | "dashboard"
  | "classSelect"
  | "mediumSelect"
  | "subjectSelect"
  | "chapterList"
  | "contentView";

type SectionId =
  | "ncert-english"
  | "ncert-hindi"
  | "solutions"
  | "notes"
  | "videos"
  | "sample-papers";

interface NavState {
  screen: Screen;
  section?: SectionId;
  classNum?: number;
  medium?: Medium;
  subject?: string;
  chapter?: Chapter;
}

// ── Constants ──────────────────────────────────────────────────────────

const SECTIONS: Array<{
  id: SectionId;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  bgColor: string;
  textColor: string;
}> = [
  {
    id: "ncert-english",
    title: "NCERT Books",
    description: "English Medium",
    icon: BookOpen,
    colorClass: "section-card-blue",
    bgColor: "#1E73BE",
    textColor: "text-white",
  },
  {
    id: "ncert-hindi",
    title: "NCERT Books",
    description: "Hindi Medium",
    icon: BookMarked,
    colorClass: "section-card-green",
    bgColor: "#2a9d5c",
    textColor: "text-white",
  },
  {
    id: "solutions",
    title: "NCERT Solutions",
    description: "Chapter-wise Q&A",
    icon: Lightbulb,
    colorClass: "section-card-orange",
    bgColor: "#e07b39",
    textColor: "text-white",
  },
  {
    id: "notes",
    title: "NCERT Notes",
    description: "Concise study notes",
    icon: FileText,
    colorClass: "section-card-purple",
    bgColor: "#7c5cbf",
    textColor: "text-white",
  },
  {
    id: "videos",
    title: "NCERT Videos",
    description: "Video lectures",
    icon: Video,
    colorClass: "section-card-red",
    bgColor: "#d94f3d",
    textColor: "text-white",
  },
  {
    id: "sample-papers",
    title: "Sample Papers",
    description: "Practice papers",
    icon: ClipboardList,
    colorClass: "section-card-yellow",
    bgColor: "#c79b2a",
    textColor: "text-white",
  },
];

const SUBJECTS_BY_CLASS: Record<string, string[]> = {
  "1-5": ["Mathematics", "English", "Hindi", "EVS"],
  "6-8": [
    "Mathematics",
    "Science",
    "Social Science",
    "English",
    "Hindi",
    "Sanskrit",
  ],
  "9-10": [
    "Mathematics",
    "Science",
    "Social Science",
    "English",
    "Hindi",
    "Sanskrit",
  ],
  "11-12": [
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology",
    "English",
    "Hindi",
  ],
};

const SUBJECT_ICONS: Record<string, string> = {
  Mathematics: "📐",
  Science: "🔬",
  "Social Science": "🌍",
  English: "📚",
  Hindi: "हि",
  Sanskrit: "𝛔",
  EVS: "🌿",
  Physics: "⚡",
  Chemistry: "⚗️",
  Biology: "🧬",
};

const SUBJECT_COLORS = [
  "bg-pastel-blue border-blue-200",
  "bg-pastel-mint border-green-200",
  "bg-pastel-yellow border-yellow-200",
  "bg-pastel-red border-red-200",
  "bg-pastel-blue border-blue-200",
  "bg-pastel-mint border-green-200",
];

function getSubjectsForClass(classNum: number): string[] {
  if (classNum <= 5) return SUBJECTS_BY_CLASS["1-5"];
  if (classNum <= 8) return SUBJECTS_BY_CLASS["6-8"];
  if (classNum <= 10) return SUBJECTS_BY_CLASS["9-10"];
  return SUBJECTS_BY_CLASS["11-12"];
}

function getContentTypeForSection(sectionId: SectionId): ContentType {
  switch (sectionId) {
    case "solutions":
      return ContentType.solutions;
    case "notes":
      return ContentType.notes;
    case "videos":
      return ContentType.video;
    case "sample-papers":
      return ContentType.sample_paper;
    default:
      return ContentType.notes;
  }
}

function sectionNeedsMediumSelect(sectionId: SectionId): boolean {
  return ["notes", "solutions", "videos", "sample-papers"].includes(sectionId);
}

// ── Splash Screen ──────────────────────────────────────────────────────

function SplashScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1500;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(onDone, 100);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gradient-splash"
      data-ocid="splash.page"
    >
      <div className="flex flex-col items-center gap-8 px-6 text-center">
        {/* Logo */}
        <div className="pulse-glow">
          <img
            src="/assets/generated/pushpendra-study-logo-transparent.dim_400x200.png"
            alt="Pushpendra Study"
            className="w-72 sm:w-80 drop-shadow-2xl"
          />
        </div>

        {/* Brand name below logo */}
        <div className="text-white">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-wide">
            Pushpendra Study
          </h1>
          <p className="mt-1 font-body text-sm text-white/70 tracking-widest uppercase">
            Learn · Grow · Excel
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-72 sm:w-80 flex flex-col items-center gap-3">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-body text-sm text-white/60 flex items-center gap-2">
            <Loader2 className="h-3 w-3 animate-spin" />
            Loading...
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="absolute bottom-6 font-body text-xs text-white/40">
        © {new Date().getFullYear()} Pushpendra Study
      </p>
    </div>
  );
}

// ── Login Screen ───────────────────────────────────────────────────────

function generateCaptcha() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

type LoginView = "login" | "signup";

function LoginScreen({ onLogin }: { onLogin: (userId: string) => void }) {
  // View toggle
  const [view, setView] = useState<LoginView>("login");

  // Login form
  const [loginUserId, setLoginUserId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [loginError2, setLoginError2] = useState("");

  // Signup form
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError2("");

    if (!loginUserId.trim() || !loginPassword.trim()) {
      setLoginError2("Please enter your User ID/Mobile and Password.");
      return;
    }
    if (captchaInput.trim().toUpperCase() !== captcha) {
      setLoginError2("Captcha does not match. Please try again.");
      refreshCaptcha();
      return;
    }

    // Validate against localStorage users
    const storedRaw = localStorage.getItem("ps_users");
    if (storedRaw) {
      const users = JSON.parse(storedRaw) as Record<
        string,
        { password: string }
      >;
      const user = users[loginUserId.trim()];
      if (!user || user.password !== loginPassword) {
        setLoginError2(
          "Invalid credentials. Please check your User ID/Mobile and Password.",
        );
        refreshCaptcha();
        return;
      }
    }
    setSessionUser(loginUserId.trim());
    onLogin(loginUserId.trim());
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");

    if (
      !firstName.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !signupPassword ||
      !confirmPassword
    ) {
      setSignupError("All fields are required.");
      return;
    }
    if (signupPassword !== confirmPassword) {
      setSignupError("Passwords do not match.");
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters.");
      return;
    }

    // Save to localStorage
    const storedRaw = localStorage.getItem("ps_users");
    const users = storedRaw
      ? (JSON.parse(storedRaw) as Record<
          string,
          { name: string; email: string; password: string }
        >)
      : {};
    users[mobile.trim()] = {
      name: firstName.trim(),
      email: email.trim(),
      password: signupPassword,
    };
    localStorage.setItem("ps_users", JSON.stringify(users));

    // Auto-login after successful signup
    setSessionUser(mobile.trim());
    setSignupSuccess(true);
    setTimeout(() => {
      onLogin(mobile.trim());
    }, 800);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-8"
      data-ocid="login.page"
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-7">
          <img
            src="/assets/generated/pushpendra-study-logo-transparent.dim_400x200.png"
            alt="Pushpendra Study"
            className="w-52 mb-3"
          />
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Pushpendra Study
          </h1>
          <p className="font-body text-sm text-muted-foreground mt-1">
            India's most trusted study resource
          </p>
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl shadow-card border border-border p-7">
          {view === "login" ? (
            <>
              <h2 className="font-heading text-xl font-bold text-foreground mb-1">
                Welcome Back!
              </h2>
              <p className="font-body text-sm text-muted-foreground mb-5">
                Sign in to access your study materials.
              </p>

              {loginError2 && (
                <div
                  className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 font-body"
                  data-ocid="login.error_state"
                >
                  {loginError2}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4" noValidate>
                {/* User ID / Mobile */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="login-userid"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    User ID / Mobile Number
                  </Label>
                  <Input
                    id="login-userid"
                    type="text"
                    placeholder="Enter User ID or Mobile Number"
                    value={loginUserId}
                    onChange={(e) => setLoginUserId(e.target.value)}
                    autoComplete="username"
                    className="h-11 font-body text-sm rounded-xl border-border"
                    data-ocid="login.input"
                  />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="login-password"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showLoginPassword ? "text" : "password"}
                      placeholder="Enter Password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      autoComplete="current-password"
                      className="h-11 font-body text-sm rounded-xl border-border pr-10"
                      data-ocid="login.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                      aria-label={
                        showLoginPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showLoginPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Captcha */}
                <div className="space-y-1.5">
                  <Label className="font-body text-sm font-medium text-foreground">
                    Captcha Verification
                  </Label>
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="flex-1 flex items-center justify-center bg-muted border border-border rounded-xl h-11 tracking-[0.3em] font-mono text-base font-bold text-foreground select-none letter-spacing-widest px-3"
                      style={{ letterSpacing: "0.3em", userSelect: "none" }}
                    >
                      {captcha}
                    </div>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      className="flex items-center justify-center h-11 w-11 rounded-xl border border-border bg-card hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                      aria-label="Refresh captcha"
                      data-ocid="login.toggle"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                  <Input
                    id="captcha-input"
                    type="text"
                    placeholder="Enter captcha code above"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    maxLength={6}
                    className="h-11 font-body text-sm rounded-xl border-border uppercase"
                    data-ocid="login.input"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 font-heading font-semibold text-base bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-md mt-1"
                  data-ocid="login.submit_button"
                >
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </form>

              <p className="mt-5 font-body text-sm text-center text-muted-foreground">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setView("signup");
                    setLoginError2("");
                  }}
                  className="text-primary font-semibold hover:underline"
                  data-ocid="login.link"
                >
                  Sign Up
                </button>
              </p>
            </>
          ) : (
            <>
              <h2 className="font-heading text-xl font-bold text-foreground mb-1">
                Create Account
              </h2>
              <p className="font-body text-sm text-muted-foreground mb-5">
                Register to start your learning journey.
              </p>

              {signupSuccess && (
                <div
                  className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-sm text-green-700 font-body"
                  data-ocid="login.success_state"
                >
                  ✅ Account created successfully! Redirecting to login...
                </div>
              )}

              {signupError && (
                <div
                  className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 font-body"
                  data-ocid="login.error_state"
                >
                  {signupError}
                </div>
              )}

              <form onSubmit={handleSignup} className="space-y-4" noValidate>
                {/* First Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-name"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    First Name
                  </Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Enter your name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                    className="h-11 font-body text-sm rounded-xl border-border"
                    data-ocid="login.input"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-email"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Email
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your email ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="h-11 font-body text-sm rounded-xl border-border"
                    data-ocid="login.input"
                  />
                </div>

                {/* Mobile */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-mobile"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Mobile Number
                  </Label>
                  <Input
                    id="signup-mobile"
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    autoComplete="tel"
                    className="h-11 font-body text-sm rounded-xl border-border"
                    data-ocid="login.input"
                  />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-password"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showSignupPassword ? "text" : "password"}
                      placeholder="Create a password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      autoComplete="new-password"
                      className="h-11 font-body text-sm rounded-xl border-border pr-10"
                      data-ocid="login.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                      aria-label={
                        showSignupPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showSignupPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="signup-confirm"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-confirm"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      className="h-11 font-body text-sm rounded-xl border-border pr-10"
                      data-ocid="login.input"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={signupSuccess}
                  className="w-full h-12 font-heading font-semibold text-base bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-md mt-1"
                  data-ocid="login.submit_button"
                >
                  {signupSuccess ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    "Sign Up"
                  )}
                </Button>
              </form>

              <p className="mt-5 font-body text-sm text-center text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setView("login");
                    setSignupError("");
                  }}
                  className="text-primary font-semibold hover:underline"
                  data-ocid="login.link"
                >
                  Login
                </button>
              </p>
            </>
          )}
        </div>

        {/* Features */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { icon: "📚", label: "NCERT Books" },
            { icon: "📝", label: "Study Notes" },
            { icon: "🎥", label: "Video Lectures" },
          ].map((f) => (
            <div
              key={f.label}
              className="flex flex-col items-center gap-1 p-3 bg-card rounded-xl border border-border"
            >
              <span className="text-xl">{f.icon}</span>
              <span className="font-body text-xs text-muted-foreground text-center">
                {f.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

// ── Header ─────────────────────────────────────────────────────────────

function Header({
  onHome,
  onLogout,
}: {
  onHome: () => void;
  onLogout: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentUser = getSessionUser();

  return (
    <header className="bg-card border-b border-border shadow-xs sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo + brand */}
        <button
          type="button"
          onClick={onHome}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          data-ocid="nav.link"
        >
          <img
            src="/assets/generated/pushpendra-study-logo-transparent.dim_400x200.png"
            alt="Pushpendra Study"
            className="h-8 w-auto"
          />
          <span className="font-heading font-bold text-foreground text-lg hidden sm:block">
            Pushpendra Study
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onHome}
            className="font-body text-sm text-muted-foreground hover:text-foreground"
            data-ocid="nav.link"
          >
            <Home className="mr-1.5 h-4 w-4" />
            Home
          </Button>

          {currentUser && (
            <div className="flex items-center gap-2 ml-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
                <User className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-body text-xs text-muted-foreground">
                  {currentUser.slice(0, 12)}
                </span>
              </div>
              <Button
                onClick={onLogout}
                variant="outline"
                size="sm"
                className="font-body text-sm border-border hover:bg-pastel-red hover:border-red-300 hover:text-red-700"
                data-ocid="nav.logout_button"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                Logout
              </Button>
            </div>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-muted"
          onClick={() => setMenuOpen((o) => !o)}
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onHome();
              setMenuOpen(false);
            }}
            className="justify-start font-body"
            data-ocid="nav.home_link"
          >
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
          {currentUser && (
            <Button
              onClick={() => {
                onLogout();
                setMenuOpen(false);
              }}
              variant="outline"
              size="sm"
              className="justify-start font-body text-red-600 border-red-200 hover:bg-pastel-red"
              data-ocid="nav.logout_button"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          )}
        </div>
      )}
    </header>
  );
}

// ── Breadcrumb ──────────────────────────────────────────────────────────

function Breadcrumb({
  items,
}: {
  items: Array<{ label: string; onClick?: () => void }>;
}) {
  return (
    <nav className="flex items-center gap-1 text-sm font-body text-muted-foreground flex-wrap">
      {items.map((item, i) => (
        <span key={`bc-${item.label}-${i}`} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />}
          {item.onClick ? (
            <button
              type="button"
              onClick={item.onClick}
              className="hover:text-primary transition-colors hover:underline underline-offset-2"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// ── Dashboard ───────────────────────────────────────────────────────────

function Dashboard({
  onSelectSection,
}: {
  onSelectSection: (section: SectionId) => void;
}) {
  const currentUser = getSessionUser();

  return (
    <main className="max-w-6xl mx-auto px-4 py-8" data-ocid="dashboard.page">
      {/* Welcome */}
      <div className="mb-8 fade-in-up">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center flex-shrink-0">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground">
              Welcome to Pushpendra Study!
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              {currentUser
                ? `Welcome, ${currentUser.slice(0, 16)}`
                : "Choose a section to start learning"}
            </p>
          </div>
        </div>
      </div>

      {/* Hero banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 fade-in-up fade-in-up-delay-1">
        <img
          src="/assets/generated/ncert-books-hero.dim_800x400.jpg"
          alt="NCERT Study Resources"
          className="w-full h-40 sm:h-52 object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-70" />
        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
          <Badge className="mb-3 w-fit bg-white/20 text-white border-white/30 font-body text-xs">
            Classes 1–12
          </Badge>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Complete NCERT Resources
          </h2>
          <p className="font-body text-sm text-white/80 mt-1">
            Books · Notes · Solutions · Videos · Sample Papers
          </p>
        </div>
      </div>

      {/* Section cards */}
      <div className="mb-4 fade-in-up fade-in-up-delay-2">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Study Resources
        </h2>
        <p className="font-body text-sm text-muted-foreground mt-0.5">
          Select a resource type to get started
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 fade-in-up fade-in-up-delay-3">
        {SECTIONS.map((section, i) => (
          <button
            type="button"
            key={section.id}
            onClick={() => onSelectSection(section.id)}
            className={`relative flex items-center gap-4 p-5 rounded-2xl ${section.colorClass} text-white card-hover shadow-card text-left`}
            data-ocid={`dashboard.section.item.${i + 1}`}
          >
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <section.icon className="h-7 w-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-white text-base leading-tight">
                {section.title}
              </h3>
              <p className="font-body text-sm text-white/80 mt-0.5">
                {section.description}
              </p>
            </div>
            <ChevronRight className="h-5 w-5 text-white/60 flex-shrink-0" />
          </button>
        ))}
      </div>

      {/* Quick info */}
      <div className="mt-10 grid grid-cols-3 gap-4">
        {[
          { value: "12", label: "Classes", color: "bg-pastel-blue" },
          { value: "6+", label: "Subjects", color: "bg-pastel-mint" },
          { value: "Free", label: "Always", color: "bg-pastel-yellow" },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.color} rounded-xl p-4 text-center border border-border`}
          >
            <div className="font-heading text-2xl font-bold text-foreground">
              {stat.value}
            </div>
            <div className="font-body text-xs text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </main>
  );
}

// ── Class Selection ──────────────────────────────────────────────────────

function ClassSelection({
  section,
  onSelectClass,
  onBack,
  onHome,
}: {
  section: SectionId;
  onSelectClass: (classNum: number) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const sectionInfo = SECTIONS.find((s) => s.id === section)!;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8" data-ocid="class_select.page">
      <Breadcrumb
        items={[
          { label: "Home", onClick: onHome },
          { label: `${sectionInfo.title} — ${sectionInfo.description}` },
        ]}
      />

      <div className="mt-6 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="font-body text-muted-foreground hover:text-foreground mb-4 -ml-2"
          data-ocid="class_select.back_button"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Button>
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Select Your Class
        </h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          Choose from Class 1 to 12
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 fade-in-up">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((cls) => (
          <button
            type="button"
            key={cls}
            onClick={() => onSelectClass(cls)}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border shadow-xs hover:border-primary hover:shadow-card hover:bg-pastel-blue card-hover"
            data-ocid={`class_select.item.${cls}`}
          >
            <span className="font-heading text-2xl font-bold text-primary">
              {cls}
            </span>
            <span className="font-body text-xs text-muted-foreground mt-0.5">
              Class
            </span>
          </button>
        ))}
      </div>

      <Footer />
    </main>
  );
}

// ── Medium Selection ─────────────────────────────────────────────────────

function MediumSelection({
  section,
  classNum,
  onSelectMedium,
  onBack,
  onHome,
}: {
  section: SectionId;
  classNum: number;
  onSelectMedium: (medium: Medium) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const sectionInfo = SECTIONS.find((s) => s.id === section)!;

  return (
    <main
      className="max-w-6xl mx-auto px-4 py-8"
      data-ocid="medium_select.page"
    >
      <Breadcrumb
        items={[
          { label: "Home", onClick: onHome },
          { label: sectionInfo.title, onClick: onBack },
          { label: `Class ${classNum}` },
        ]}
      />

      <div className="mt-6 mb-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="font-body text-muted-foreground hover:text-foreground mb-4 -ml-2"
          data-ocid="medium_select.back_button"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Button>
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Choose Medium
        </h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          Select your preferred language medium
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl fade-in-up">
        <button
          type="button"
          onClick={() => onSelectMedium(Medium.english)}
          className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-card border-2 border-border hover:border-primary hover:shadow-card card-hover"
          data-ocid="medium_select.english_button"
        >
          <div className="w-16 h-16 rounded-full bg-pastel-blue flex items-center justify-center">
            <span className="text-3xl">🇬🇧</span>
          </div>
          <div className="text-center">
            <h3 className="font-heading font-bold text-foreground text-lg">
              English Medium
            </h3>
            <p className="font-body text-sm text-muted-foreground mt-1">
              Study in English
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectMedium(Medium.hindi)}
          className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-card border-2 border-border hover:border-primary hover:shadow-card card-hover"
          data-ocid="medium_select.hindi_button"
        >
          <div className="w-16 h-16 rounded-full bg-pastel-mint flex items-center justify-center">
            <span className="text-3xl">🇮🇳</span>
          </div>
          <div className="text-center">
            <h3 className="font-heading font-bold text-foreground text-lg">
              Hindi Medium
            </h3>
            <p className="font-body text-sm text-muted-foreground mt-1">
              हिंदी में पढ़ें
            </p>
          </div>
        </button>
      </div>

      <Footer />
    </main>
  );
}

// ── Subject Selection ────────────────────────────────────────────────────

function SubjectSelection({
  section,
  classNum,
  medium,
  onSelectSubject,
  onBack,
  onHome,
}: {
  section: SectionId;
  classNum: number;
  medium: Medium;
  onSelectSubject: (subject: string) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const sectionInfo = SECTIONS.find((s) => s.id === section)!;
  const subjects = getSubjectsForClass(classNum);

  return (
    <main
      className="max-w-6xl mx-auto px-4 py-8"
      data-ocid="subject_select.page"
    >
      <Breadcrumb
        items={[
          { label: "Home", onClick: onHome },
          { label: sectionInfo.title, onClick: onBack },
          { label: `Class ${classNum}` },
        ]}
      />

      <div className="mt-6 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="font-body text-muted-foreground hover:text-foreground mb-4 -ml-2"
          data-ocid="subject_select.back_button"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Button>
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Select a Subject
        </h1>
        <p className="font-body text-sm text-muted-foreground mt-1">
          Class {classNum} · <span className="capitalize">{medium}</span> Medium
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 fade-in-up">
        {subjects.map((subject, i) => (
          <button
            type="button"
            key={subject}
            onClick={() => onSelectSubject(subject)}
            className={`flex flex-col items-center gap-3 p-5 rounded-2xl border ${SUBJECT_COLORS[i % SUBJECT_COLORS.length]} hover:border-primary hover:shadow-card card-hover`}
            data-ocid={`subject_select.item.${i + 1}`}
          >
            <span className="text-3xl">{SUBJECT_ICONS[subject] ?? "📖"}</span>
            <span className="font-heading font-semibold text-sm text-foreground text-center leading-tight">
              {subject}
            </span>
          </button>
        ))}
      </div>

      <Footer />
    </main>
  );
}

// ── Chapter List ─────────────────────────────────────────────────────────

function ChapterList({
  section,
  classNum,
  medium,
  subject,
  onSelectChapter,
  onBack,
  onHome,
}: {
  section: SectionId;
  classNum: number;
  medium: Medium;
  subject: string;
  onSelectChapter: (chapter: Chapter) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const { actor, isFetching } = useActor();
  const sectionInfo = SECTIONS.find((s) => s.id === section)!;
  const contentType = getContentTypeForSection(section);

  const { data: backendChapters, isLoading } = useQuery<Chapter[]>({
    queryKey: ["chapters", classNum, subject, contentType, medium],
    queryFn: async () => {
      if (!actor) return [];
      const bySubject = await actor.getChaptersBySubject(subject);
      return bySubject.filter(
        (c) =>
          Number(c.class) === classNum &&
          c.contentType === contentType &&
          c.medium === medium,
      );
    },
    enabled: !!actor && !isFetching,
  });

  const chapters =
    backendChapters && backendChapters.length > 0
      ? backendChapters
      : getDemoChapters(classNum, subject, contentType, medium);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8" data-ocid="chapter_list.page">
      <Breadcrumb
        items={[
          { label: "Home", onClick: onHome },
          { label: sectionInfo.title, onClick: onBack },
          { label: `Class ${classNum}` },
          { label: subject },
        ]}
      />

      <div className="mt-6 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="font-body text-muted-foreground hover:text-foreground mb-4 -ml-2"
          data-ocid="chapter_list.back_button"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Button>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: sectionInfo.bgColor }}
          >
            <sectionInfo.icon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-heading text-xl font-bold text-foreground">
              {subject} — Class {classNum}
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              {sectionInfo.title} · <span className="capitalize">{medium}</span>{" "}
              Medium
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="chapter_list.loading_state">
          {["sk1", "sk2", "sk3", "sk4", "sk5"].map((k) => (
            <Skeleton key={k} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : chapters.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="chapter_list.empty_state"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground mb-3" />
          <h3 className="font-heading font-semibold text-foreground">
            No chapters found
          </h3>
          <p className="font-body text-sm text-muted-foreground mt-1">
            Content for this selection hasn't been added yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3 fade-in-up" data-ocid="chapter_list.list">
          {chapters.map((chapter, i) => (
            <button
              type="button"
              key={Number(chapter.id)}
              onClick={() => onSelectChapter(chapter)}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-card card-hover text-left"
              data-ocid={`chapter_list.item.${i + 1}`}
            >
              <div className="w-10 h-10 rounded-full bg-pastel-blue border border-blue-200 flex items-center justify-center flex-shrink-0">
                <span className="font-heading font-bold text-primary text-sm">
                  {i + 1}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-foreground text-sm truncate">
                  {chapter.name}
                </h3>
                {chapter.teacher && chapter.teacher !== "NCERT" && (
                  <p className="font-body text-xs text-muted-foreground mt-0.5">
                    By {chapter.teacher}
                  </p>
                )}
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </button>
          ))}
        </div>
      )}

      <Footer />
    </main>
  );
}

// ── Content Viewer ───────────────────────────────────────────────────────

function NotesContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-3 font-body text-foreground">
      {lines.map((line, i) => {
        const k = `line-${i}`;
        if (line.startsWith("**") && line.endsWith("**")) {
          return (
            <h3
              key={k}
              className="font-heading font-bold text-lg text-primary mt-4 first:mt-0"
            >
              {line.replace(/\*\*/g, "")}
            </h3>
          );
        }
        if (line.startsWith("- ")) {
          return (
            <li
              key={k}
              className="list-disc list-inside text-sm text-foreground/90 ml-2"
            >
              {line.slice(2)}
            </li>
          );
        }
        if (line.match(/^\d+\. /)) {
          return (
            <li
              key={k}
              className="list-decimal list-inside text-sm text-foreground/90 ml-2"
            >
              {line.replace(/^\d+\. /, "")}
            </li>
          );
        }
        if (line.trim() === "") {
          return <div key={k} className="h-2" />;
        }
        return (
          <p key={k} className="text-sm leading-relaxed text-foreground/90">
            {line}
          </p>
        );
      })}
    </div>
  );
}

function SolutionsContent({ content }: { content: string }) {
  const qaPairs = content.split("\n\n").filter(Boolean);
  return (
    <div className="space-y-4">
      {qaPairs.map((pair, i) => {
        const lines = pair.split("\n");
        const question = lines[0];
        const answer = lines.slice(1).join(" ");
        return (
          <div
            key={question || i.toString()}
            className="rounded-xl border border-border overflow-hidden"
          >
            <div className="bg-pastel-blue border-b border-blue-200 px-4 py-3">
              <p className="font-heading font-semibold text-sm text-primary">
                {question}
              </p>
            </div>
            <div className="bg-card px-4 py-3">
              <p className="font-body text-sm text-foreground/90 leading-relaxed">
                {answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function getClass9HindiScienceThumbnail(
  chapterName: string,
): { src: string; label: string } | null {
  const chNum = chapterName.match(/Chapter\s+(\d+)/i);
  if (!chNum) return null;
  const n = Number.parseInt(chNum[1], 10);
  if (n >= 1 && n <= 4) {
    return {
      src: "/assets/generated/class9-chemistry-hindi-thumb.dim_400x300.jpg",
      label:
        "\u0930\u0938\u093e\u092f\u0928 \u0935\u093f\u091c\u094d\u091e\u093e\u0928",
    };
  }
  if (n === 5 || n === 6 || n === 12) {
    return {
      src: "/assets/generated/class9-biology-hindi-thumb.dim_400x300.jpg",
      label: "\u091c\u0940\u0935 \u0935\u093f\u091c\u094d\u091e\u093e\u0928",
    };
  }
  if (n >= 7 && n <= 11) {
    return {
      src: "/assets/generated/class9-physics-hindi-thumb.dim_400x300.jpg",
      label:
        "\u092d\u094c\u0924\u093f\u0915 \u0935\u093f\u091c\u094d\u091e\u093e\u0928",
    };
  }
  return null;
}

function VideoContent({ chapter }: { chapter: Chapter }) {
  const youtubeId = chapter.videoUrl?.includes("youtube.com")
    ? chapter.videoUrl.split("v=")[1]?.split("&")[0]
    : null;

  const isClass9HindiScience =
    chapter.subject === "Science" &&
    chapter.medium === "hindi" &&
    Number(chapter.class) === 9;

  const subjectThumb = isClass9HindiScience
    ? getClass9HindiScienceThumbnail(chapter.name)
    : null;

  return (
    <div className="space-y-4">
      {/* Subject thumbnail banner for Class 9 Hindi Science chapters */}
      {subjectThumb && (
        <div className="relative rounded-xl overflow-hidden border border-border">
          <img
            src={subjectThumb.src}
            alt={subjectThumb.label}
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm font-body text-xs px-3 py-1">
              {subjectThumb.label}
            </Badge>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        {youtubeId ? (
          <div className="aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={chapter.name}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="aspect-video bg-navy/10 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Play className="h-8 w-8 text-primary" />
            </div>
            <p className="font-body text-sm text-muted-foreground">
              Video lecture for {chapter.name}
            </p>
            {chapter.videoUrl && (
              <a
                href={chapter.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs text-primary hover:underline"
              >
                Open video link
              </a>
            )}
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl border border-border p-4">
        <h3 className="font-heading font-semibold text-foreground mb-2">
          About this Lecture
        </h3>
        {chapter.teacher && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-pastel-blue border border-blue-200 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-body text-sm font-medium text-foreground">
                {chapter.teacher}
              </p>
              <p className="font-body text-xs text-muted-foreground">
                Instructor
              </p>
            </div>
          </div>
        )}
        {chapter.content && (
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            {chapter.content}
          </p>
        )}
      </div>
    </div>
  );
}

function ContentViewer({
  section,
  classNum,
  medium,
  subject,
  chapter,
  onBack,
  onHome,
}: {
  section: SectionId;
  classNum: number;
  medium: Medium;
  subject: string;
  chapter: Chapter;
  onBack: () => void;
  onHome: () => void;
}) {
  const sectionInfo = SECTIONS.find((s) => s.id === section)!;
  const contentType = getContentTypeForSection(section);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8" data-ocid="content_view.page">
      <Breadcrumb
        items={[
          { label: "Home", onClick: onHome },
          { label: sectionInfo.title, onClick: onBack },
          { label: `Class ${classNum}` },
          { label: subject, onClick: onBack },
          { label: chapter.name },
        ]}
      />

      <div className="mt-6 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="font-body text-muted-foreground hover:text-foreground mb-4 -ml-2"
          data-ocid="content_view.back_button"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Chapters
        </Button>

        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: sectionInfo.bgColor }}
          >
            <sectionInfo.icon className="h-5 w-5 text-white" />
          </div>
          <div>
            <Badge className="mb-2 text-xs font-body" variant="secondary">
              {sectionInfo.title} · Class {classNum} ·{" "}
              <span className="capitalize ml-1">{medium}</span>
            </Badge>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {chapter.name}
            </h1>
            <p className="font-body text-sm text-muted-foreground mt-0.5">
              {subject}
            </p>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div
        className="bg-card rounded-2xl border border-border p-6 shadow-card fade-in-up"
        data-ocid="content_view.panel"
      >
        {contentType === ContentType.video ? (
          <VideoContent chapter={chapter} />
        ) : contentType === ContentType.solutions ? (
          <SolutionsContent content={chapter.content} />
        ) : (
          <NotesContent content={chapter.content} />
        )}
      </div>

      <Footer />
    </main>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t border-border">
      <p className="font-body text-xs text-center text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(
    () => !!getSessionUser(),
  );

  const [screen, setScreen] = useState<Screen>("splash");
  const [navState, setNavState] = useState<NavState>({ screen: "splash" });

  // Handle screen transitions based on auth state
  useEffect(() => {
    if (screen === "splash") return;
    if (!isLoggedIn && screen !== "login") {
      setScreen("login");
      setNavState({ screen: "login" });
    }
  }, [isLoggedIn, screen]);

  const handleSplashDone = useCallback(() => {
    setScreen(isLoggedIn ? "dashboard" : "login");
    setNavState({ screen: isLoggedIn ? "dashboard" : "login" });
  }, [isLoggedIn]);

  const handleLogin = useCallback((_userId: string) => {
    setIsLoggedIn(true);
    setScreen("dashboard");
    setNavState({ screen: "dashboard" });
  }, []);

  const handleLogout = useCallback(() => {
    clearSessionUser();
    setIsLoggedIn(false);
    setScreen("login");
    setNavState({ screen: "login" });
  }, []);

  const goHome = useCallback(() => {
    setScreen("dashboard");
    setNavState({ screen: "dashboard" });
  }, []);

  const handleSelectSection = useCallback((section: SectionId) => {
    setScreen("classSelect");
    setNavState({ screen: "classSelect", section });
  }, []);

  const handleSelectClass = useCallback(
    (classNum: number) => {
      const section = navState.section!;
      // For NCERT books, medium is baked into section; for others, ask medium
      if (section === "ncert-english") {
        setScreen("subjectSelect");
        setNavState((prev) => ({
          ...prev,
          screen: "subjectSelect",
          classNum,
          medium: Medium.english,
        }));
      } else if (section === "ncert-hindi") {
        setScreen("subjectSelect");
        setNavState((prev) => ({
          ...prev,
          screen: "subjectSelect",
          classNum,
          medium: Medium.hindi,
        }));
      } else if (sectionNeedsMediumSelect(section)) {
        setScreen("mediumSelect");
        setNavState((prev) => ({ ...prev, screen: "mediumSelect", classNum }));
      } else {
        setScreen("subjectSelect");
        setNavState((prev) => ({
          ...prev,
          screen: "subjectSelect",
          classNum,
          medium: Medium.english,
        }));
      }
    },
    [navState],
  );

  const handleSelectMedium = useCallback((medium: Medium) => {
    setScreen("subjectSelect");
    setNavState((prev) => ({ ...prev, screen: "subjectSelect", medium }));
  }, []);

  const handleSelectSubject = useCallback((subject: string) => {
    setScreen("chapterList");
    setNavState((prev) => ({ ...prev, screen: "chapterList", subject }));
  }, []);

  const handleSelectChapter = useCallback((chapter: Chapter) => {
    setScreen("contentView");
    setNavState((prev) => ({ ...prev, screen: "contentView", chapter }));
  }, []);

  const handleBack = useCallback(() => {
    const screenOrder: Screen[] = [
      "dashboard",
      "classSelect",
      "mediumSelect",
      "subjectSelect",
      "chapterList",
      "contentView",
    ];
    const idx = screenOrder.indexOf(screen);
    if (idx <= 0) {
      goHome();
      return;
    }

    let prevScreen = screenOrder[idx - 1];

    // Skip mediumSelect when going back if section doesn't need it
    if (
      prevScreen === "mediumSelect" &&
      navState.section &&
      !sectionNeedsMediumSelect(navState.section)
    ) {
      prevScreen = screenOrder[idx - 2] ?? "dashboard";
    }

    setScreen(prevScreen);
    setNavState((prev) => ({ ...prev, screen: prevScreen }));
  }, [screen, navState, goHome]);

  // ── Render ──

  if (screen === "splash") {
    return (
      <>
        <SplashScreen onDone={handleSplashDone} />
        <Toaster />
      </>
    );
  }

  if (screen === "login" || !isLoggedIn) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onHome={goHome} onLogout={handleLogout} />

      <div className="flex-1">
        {screen === "dashboard" && (
          <Dashboard onSelectSection={handleSelectSection} />
        )}

        {screen === "classSelect" && navState.section && (
          <ClassSelection
            section={navState.section}
            onSelectClass={handleSelectClass}
            onBack={handleBack}
            onHome={goHome}
          />
        )}

        {screen === "mediumSelect" &&
          navState.section &&
          navState.classNum !== undefined && (
            <MediumSelection
              section={navState.section}
              classNum={navState.classNum}
              onSelectMedium={handleSelectMedium}
              onBack={handleBack}
              onHome={goHome}
            />
          )}

        {screen === "subjectSelect" &&
          navState.section &&
          navState.classNum !== undefined &&
          navState.medium !== undefined && (
            <SubjectSelection
              section={navState.section}
              classNum={navState.classNum}
              medium={navState.medium}
              onSelectSubject={handleSelectSubject}
              onBack={handleBack}
              onHome={goHome}
            />
          )}

        {screen === "chapterList" &&
          navState.section &&
          navState.classNum !== undefined &&
          navState.medium !== undefined &&
          navState.subject && (
            <ChapterList
              section={navState.section}
              classNum={navState.classNum}
              medium={navState.medium}
              subject={navState.subject}
              onSelectChapter={handleSelectChapter}
              onBack={handleBack}
              onHome={goHome}
            />
          )}

        {screen === "contentView" &&
          navState.section &&
          navState.classNum !== undefined &&
          navState.medium !== undefined &&
          navState.subject &&
          navState.chapter && (
            <ContentViewer
              section={navState.section}
              classNum={navState.classNum}
              medium={navState.medium}
              subject={navState.subject}
              chapter={navState.chapter}
              onBack={handleBack}
              onHome={goHome}
            />
          )}
      </div>

      <Toaster />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918005294484"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-8 h-8"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="whatsapp-title"
        >
          <title id="whatsapp-title">WhatsApp</title>
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.832 4.584 2.236 6.342L4.5 27.5l6.326-1.658A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.92 0-3.73-.498-5.303-1.37l-.38-.218-3.75.984.999-3.637-.245-.382A9.954 9.954 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.49-7.4c-.3-.15-1.77-.874-2.045-.973-.275-.1-.475-.15-.675.15-.2.3-.775.973-.95 1.173-.175.2-.35.225-.65.075-.3-.15-1.265-.466-2.41-1.485-.89-.794-1.49-1.774-1.665-2.074-.175-.3-.018-.462.131-.611.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.585-.492-.505-.675-.515l-.575-.01c-.2 0-.525.075-.8.375s-1.05 1.025-1.05 2.5 1.075 2.9 1.225 3.1c.15.2 2.116 3.229 5.126 4.529.716.309 1.275.494 1.711.632.719.228 1.373.196 1.89.119.576-.086 1.772-.725 2.022-1.425.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35z" />
        </svg>
      </a>
    </div>
  );
}
