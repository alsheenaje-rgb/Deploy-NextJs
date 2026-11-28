import Link from "next/link";
import React from "react";

export default function Contact() {
  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white text-center">
      <h1 className="font-extrabold text-2xl bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-2">
        Get in Touch
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Feel free to reach out via email!
      </p>

      {/* Email Card */}
      <div className="bg-purple-50/80 border border-purple-100 rounded-2xl p-4 mb-8">
        <span className="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">
          School Gmail
        </span>
        <a
          href="mailto:jadeburgge.jacob@hcdc.edu.ph"
          className="text-pink-600 font-medium hover:underline break-all"
        >
          alsheena.je@hcdc.edu.ph
        </a>
      </div>

      <Link
        href="/"
        className="inline-block w-full bg-slate-900 text-white font-medium py-2.5 px-6 rounded-xl shadow hover:bg-slate-800 transition-colors"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
