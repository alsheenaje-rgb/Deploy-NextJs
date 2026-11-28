import MyMotto from "./components/MyMotto";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white text-center transition-all">
      {/* Status Badge */}
      <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wide text-purple-700 bg-purple-100 rounded-full">
        ✨ First Next.js Project
      </span>

      {/* Hero Greeting */}
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Hello! I&apos;m{" "}
        <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          Alsheena Je
        </span>
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Aspiring Developer &amp; Student
      </p>

      {/* Motto Component */}
      <MyMotto />

      {/* Navigation Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/about"
          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium py-2.5 px-5 rounded-xl shadow-md hover:opacity-90 hover:-translate-y-0.5 transition-all"
        >
          About Me
        </Link>
        <Link
          href="/contact"
          className="flex-1 bg-purple-50 text-purple-700 border border-purple-200 font-medium py-2.5 px-5 rounded-xl hover:bg-purple-100 hover:-translate-y-0.5 transition-all"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}
