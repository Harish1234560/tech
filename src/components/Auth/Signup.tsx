import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  UserPlus,
  GraduationCap,
  Briefcase,
  Shield,
} from "lucide-react";

import ThreeBackground from "../ThreeBackground";

interface SignupProps {
  onToggleMode: () => void;
}

export default function Signup({ onToggleMode }: SignupProps) {
  const { signUp } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"student" | "alumni" | "admin">("student");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signUp(email, password, fullName, role);
      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Signup failed. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  /* SUCCESS SCREEN */

  if (success) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4">
        <ThreeBackground />

        <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-8 text-center z-10">
          <div className="inline-block p-3 bg-green-500 rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Account Created!
          </h2>

          <p className="text-gray-600 mb-6">
            Your account has been successfully created.
          </p>

          <button
            onClick={onToggleMode}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Go to Sign In
          </button>
        </div>
      </div>
    );
  }

  /* SIGNUP FORM */

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
      <ThreeBackground />

      <div className="max-w-md w-full bg-white/90 dark:bg-slate-900/80 backdrop-blur-lg rounded-xl shadow-2xl p-8 border border-white/30 dark:border-slate-700 z-10">

        {/* Header */}

        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-blue-600 rounded-full mb-4 shadow-lg">
            <UserPlus className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Join EduConnect
          </h2>

          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Create your account
          </p>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit} className="space-y-6">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* ROLE */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              I am a
            </label>

            <div className="grid grid-cols-3 gap-3">

              {/* STUDENT */}

              <button
                type="button"
                onClick={() => setRole("student")}
                className={`p-4 border rounded-lg flex flex-col items-center gap-2 transition ${
                  role === "student"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <GraduationCap className="w-7 h-7" />
                <span className="text-sm font-semibold">Student</span>
              </button>

              {/* ALUMNI */}

              <button
                type="button"
                onClick={() => setRole("alumni")}
                className={`p-4 border rounded-lg flex flex-col items-center gap-2 transition ${
                  role === "alumni"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <Briefcase className="w-7 h-7" />
                <span className="text-sm font-semibold">Alumni</span>
              </button>

              {/* ADMIN */}

              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`p-4 border rounded-lg flex flex-col items-center gap-2 transition ${
                  role === "admin"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <Shield className="w-7 h-7" />
                <span className="text-sm font-semibold">Admin</span>
              </button>

            </div>
          </div>

          {/* NAME */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* EMAIL */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* PASSWORD */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <p className="text-sm text-gray-500 mt-1">
              Minimum 6 characters
            </p>
          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* LOGIN LINK */}

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?

            <button
              onClick={onToggleMode}
              className="text-blue-600 font-semibold ml-2 hover:underline"
            >
              Sign In
            </button>

          </p>
        </div>

      </div>
    </div>
  );
}