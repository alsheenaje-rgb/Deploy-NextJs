import React from "react";

export default function MyMotto() {
  return (
    <blockquote className="my-6 bg-white/80 backdrop-blur-sm border-l-4 border-pink-500 px-6 py-4 rounded-r-xl shadow-sm text-left">
      <p className="italic text-slate-700 font-medium text-base sm:text-lg">
        &ldquo;Libre lang mangarap, pero ang tuition hindi.&rdquo;
      </p>
      <footer className="mt-1 text-xs font-semibold uppercase tracking-wider text-pink-500">
        — Daily Motto
      </footer>
    </blockquote>
  );
}