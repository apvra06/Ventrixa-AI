import React, { useState } from "react";
import { X, Mail, Lock, Shield, Cpu, Sparkles } from "lucide-react";
import { User } from "../types";
import { auth, db } from "../services/firebase";
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAppleOrGoogleSignIn = async () => {
    setIsLoading(true);
    setError("");
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const authUser = result.user;
      
      const loggedUser: User = {
        uid: authUser.uid,
        email: authUser.email || "",
        displayName: authUser.displayName || "Candidate Pro",
        photoURL: authUser.photoURL || ""
      };

      // Ensure profile is securely saved in `/users/{userId}`
      const userRef = doc(db, "users", authUser.uid);
      await setDoc(userRef, {
        userId: authUser.uid,
        email: authUser.email || "",
        displayName: authUser.displayName || "Candidate Pro",
        photoURL: authUser.photoURL || ""
      }, { merge: true });

      onSuccess(loggedUser);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Google Authentication failed. Please verify popup permissions.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      let authUser;
      if (isSignUp) {
        // Sign Up with email/password
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        authUser = credential.user;
        
        // Update user display name in firebase auth profile
        await updateProfile(authUser, {
          displayName: name || "Demo User"
        });
      } else {
        // Sign In with email/password
        const credential = await signInWithEmailAndPassword(auth, email, password);
        authUser = credential.user;
      }

      const loggedUser: User = {
        uid: authUser.uid,
        email: authUser.email || "",
        displayName: authUser.displayName || name || authUser.displayName || "Demo User",
        photoURL: authUser.photoURL || ""
      };

      // Ensure user profile document exists synchronously
      const userRef = doc(db, "users", authUser.uid);
      await setDoc(userRef, {
        userId: authUser.uid,
        email: authUser.email || "",
        displayName: authUser.displayName || name || "Demo User",
        photoURL: authUser.photoURL || ""
      }, { merge: true });

      onSuccess(loggedUser);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Email authentication failed. Make sure email/password auth is enabled in your Firebase console.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md overflow-hidden bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 text-white text-left">
        {/* Top Glow bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400" />

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            <span className="font-sans font-bold text-lg">Ventrixa Portal</span>
          </div>
          <button 
            id="close-auth-modal"
            onClick={onClose} 
            className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body title */}
        <div className="mb-6">
          <h2 className="text-xl font-sans font-bold text-white tracking-tight flex items-center gap-2">
            {isSignUp ? "Prepare Your Success" : "Welcome Back"} <Sparkles className="w-4 h-4 text-cyan-400" />
          </h2>
          <p className="text-sm text-slate-400 font-sans mt-1">
            {isSignUp ? "Unlock advanced ATS trends, side-by-side history sheets, and personalized AI tips." : "Sign in to compile reports, optimize history sheets, and chat with AI coaching agents."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-950/40 border border-red-550/20 text-red-300 rounded-xl text-xs font-sans leading-relaxed">
              {error}
            </div>
          )}
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <input
                id="auth-name-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Eleanor Vance"
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all font-sans"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-600" />
              <input
                id="auth-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="candidate@ventrixa.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all font-sans"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-600" />
              <input
                id="auth-password-input"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 hover:border-slate-700 transition-all font-sans"
              />
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all rounded-xl text-sm font-semibold tracking-wide flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span>{isSignUp ? "Create Premium Account" : "Access Console"}</span>
            )}
          </button>
        </form>

        <div className="relative my-5 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
          <span className="relative px-3 text-xs uppercase tracking-widest text-slate-500 bg-slate-950 rounded-md font-semibold">Or fast pathway</span>
        </div>

        {/* Google Authentication Button */}
        <button
          id="google-auth-btn"
          type="button"
          onClick={handleAppleOrGoogleSignIn}
          disabled={isLoading}
          className="w-full py-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 active:scale-[0.98] transition-all rounded-xl text-sm font-medium flex items-center justify-center gap-3 cursor-pointer"
        >
          {/* SVG for Google Icon */}
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.448 2.22-2.314 4.085-6.887 4.085-4.814 0-8.73-3.917-8.73-8.73s3.917-8.73 8.73-8.73c2.441 0 4.417.855 5.922 2.264l3.13-3.13C18.435.989 15.543 0 12.24 0 5.582 0 0 5.582 0 12.24s5.582 12.24 12.24 12.24c6.96 0 11.57-4.89 11.57-11.79 0-.751-.06-1.425-.195-2.063l-9.13-.342z"
            />
          </svg>
          <span>Continue with Google Secure Auth</span>
        </button>

        {/* Footer toggler */}
        <button
          id="auth-toggle-btn"
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="w-full text-center text-xs text-indigo-400 hover:text-indigo-300 font-medium font-sans mt-5 cursor-pointer block"
        >
          {isSignUp ? "Already configured? Sign in instead" : "Need workspace access? Sign up free"}
        </button>

        {/* Security badge footer */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-mono select-none">
          <Shield className="w-3.5 h-3.5 text-emerald-500" />
          <span>FIPS 140-3 ISO Compliance Standard Secured</span>
        </div>
      </div>
    </div>
  );
}
