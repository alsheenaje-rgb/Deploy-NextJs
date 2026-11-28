import Link from "next/link";
import React from "react";

export default function About() {
  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white text-center">
      <h1 className="font-extrabold text-2xl bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-6">
        About Me
      </h1>

      {/* Profile Image with Gradient Ring */}
      <div className="relative mx-auto w-44 h-44 mb-6 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-pink-500 shadow-lg">
        <img
          className="w-full h-full object-cover rounded-full border-4 border-white"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4bNuvF-B9xFibZbx7oHxadLqwJ5iSZsaxnTBRzHqWmw&s=10"
          alt="Alsheena Je"
        />
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-8">
        Welcome to my page! I&apos;m currently exploring web development and
        building my very first project using Next.js and Tailwind CSS.
      </p>

      <Link
        href="/"
        className="inline-block w-full bg-slate-900 text-white font-medium py-2.5 px-6 rounded-xl shadow hover:bg-slate-800 transition-colors"
      >
        ← Back to Home
      </Link>
    </div>
  );
}