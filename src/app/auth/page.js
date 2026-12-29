"use client";

import Link from "next/link";
import { useState } from "react";
import WebGLShader from "../web-gl-shader";

export default function AuthPage() {
  const [authView, setAuthView] = useState("choice");
  const [formMessage, setFormMessage] = useState("");

  const chooseAuthView = (view) => {
    setFormMessage("");
    setAuthView(view);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormMessage("Authentication is not connected yet.");
  };

  return (
    <div className="relative isolate min-h-screen min-w-[320px] bg-[#030304] font-sans text-[#f7f7f8] scheme-dark">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <WebGLShader />
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(90deg,#030304_0%,transparent_28%,transparent_72%,#030304_100%),linear-gradient(0deg,#030304_0%,transparent_28%,transparent_72%,#030304_100%)]" />
      </div>

      <main className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-black/70 p-6 backdrop-blur-[12px] max-[600px]:p-4">
        <section className="relative max-h-[min(90vh,820px)] w-full max-w-[470px] overflow-y-auto rounded-[24px] border border-white/20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(75,82,100,0.19),transparent_55%),rgba(16,17,21,0.88)] p-[clamp(30px,6vw,48px)] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.11),0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-[30px] max-[600px]:rounded-[19px] max-[600px]:px-6 max-[600px]:py-9">
          <Link
            className="absolute right-[18px] top-4 grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-[1.4rem] leading-none text-white/[0.78] no-underline transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            href="/"
            aria-label="Back to home"
          >
            ×
          </Link>

          {authView === "choice" ? (
            <div>
              <span className="m-0 text-[0.68rem] font-semibold tracking-[0.19em] text-[#9ce8b6]">
                RAG WORKSPACE
              </span>
              <h1 className="mb-0 mt-[14px] text-[clamp(1.9rem,6vw,2.45rem)] leading-[1.12] tracking-[-0.055em]">
                Access your workspace.
              </h1>
              <p className="mb-7 mt-3 text-[0.9rem] leading-[1.6] text-white/[0.57]">
                Choose how you&apos;d like to continue.
              </p>
              <button
                className="mt-3 flex min-h-[78px] w-full items-center justify-between gap-4 rounded-[14px] border border-white/[0.13] bg-white/[0.04] px-[18px] py-4 text-left text-white transition-colors hover:border-white/[0.35] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 motion-reduce:transition-none"
                type="button"
                onClick={() => chooseAuthView("register")}
              >
                <span className="grid gap-[6px]">
                  <strong className="text-[0.9rem]">Create an account</strong>
                  <small className="text-[0.75rem] text-white/[0.55]">
                    Set up access to your RAG workspace.
                  </small>
                </span>
              </button>
              <button
                className="mt-3 flex min-h-[78px] w-full items-center justify-between gap-4 rounded-[14px] border border-white/[0.13] bg-white/[0.04] px-[18px] py-4 text-left text-white transition-colors hover:border-white/[0.35] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 motion-reduce:transition-none"
                type="button"
                onClick={() => chooseAuthView("login")}
              >
                <span className="grid gap-[6px]">
                  <strong className="text-[0.9rem]">Log in</strong>
                  <small className="text-[0.75rem] text-white/[0.55]">
                    Continue to your workspace.
                  </small>
                </span>
              </button>
              <Link
                className="mx-auto mt-[22px] block w-fit text-[0.78rem] text-white/[0.52] no-underline hover:text-white/80"
                href="/"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <div>
              <span className="m-0 text-[0.68rem] font-semibold tracking-[0.19em] text-[#9ce8b6]">
                {authView === "register" ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}
              </span>
              <h1 className="mb-0 mt-[14px] text-[clamp(1.9rem,6vw,2.45rem)] leading-[1.12] tracking-[-0.055em]">
                {authView === "register"
                  ? "Create your account."
                  : "Log in to your workspace."}
              </h1>
              <p className="mb-7 mt-3 text-[0.9rem] leading-[1.6] text-white/[0.57]">
                {authView === "register"
                  ? "Set up your access to RAG Workspace."
                  : "Enter your account details to continue."}
              </p>

              <form className="grid gap-[17px]" onSubmit={handleSubmit}>
                {authView === "register" && (
                  <label className="grid gap-2 text-[0.78rem] font-medium text-white/[0.82]">
                    Your name
                    <input
                      className="min-h-12 w-full rounded-[10px] border border-white/[0.14] bg-black/[0.19] px-[14px] font-sans text-[0.85rem] text-white outline-none transition-colors placeholder:text-white/[0.32] focus:border-[#9ce8b6]/70 focus:bg-black/30 motion-reduce:transition-none"
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Full name"
                      required
                    />
                  </label>
                )}
                <label className="grid gap-2 text-[0.78rem] font-medium text-white/[0.82]">
                  Email address
                  <input
                    className="min-h-12 w-full rounded-[10px] border border-white/[0.14] bg-black/[0.19] px-[14px] font-sans text-[0.85rem] text-white outline-none transition-colors placeholder:text-white/[0.32] focus:border-[#9ce8b6]/70 focus:bg-black/30 motion-reduce:transition-none"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    required
                  />
                </label>
                <label className="grid gap-2 text-[0.78rem] font-medium text-white/[0.82]">
                  Password
                  <input
                    className="min-h-12 w-full rounded-[10px] border border-white/[0.14] bg-black/[0.19] px-[14px] font-sans text-[0.85rem] text-white outline-none transition-colors placeholder:text-white/[0.32] focus:border-[#9ce8b6]/70 focus:bg-black/30 motion-reduce:transition-none"
                    type="password"
                    name="password"
                    autoComplete={
                      authView === "register" ? "new-password" : "current-password"
                    }
                    placeholder="At least 8 characters"
                    minLength={8}
                    required
                  />
                </label>
                <button
                  className="mt-1 flex min-h-[50px] items-center justify-center rounded-full border border-white/20 bg-[#f1f2f2] font-sans text-[0.85rem] font-semibold text-[#101114] transition hover:-translate-y-px hover:bg-white focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 motion-reduce:transition-none"
                  type="submit"
                >
                  {authView === "register" ? "Create account" : "Log in"}
                </button>
                {formMessage && (
                  <p className="m-0 text-[0.78rem] leading-[1.5] text-[#ffce95]" role="status">
                    {formMessage}
                  </p>
                )}
              </form>

              <p className="mb-0 mt-[22px] text-center text-[0.78rem] text-white/[0.55]">
                {authView === "register"
                  ? "Already have an account?"
                  : "Need an account?"}{" "}
                <button
                  className="border-0 bg-transparent p-0 font-sans text-[0.78rem] text-[#a4e7b9] hover:underline focus-visible:outline-2 focus-visible:outline-white"
                  type="button"
                  onClick={() =>
                    chooseAuthView(authView === "register" ? "login" : "register")
                  }
                >
                  {authView === "register" ? "Log in" : "Create account"}
                </button>
              </p>
              <button
                className="mx-auto mt-[22px] block border-0 bg-transparent p-0 font-sans text-[0.78rem] text-white/[0.52] hover:text-white/80 focus-visible:outline-2 focus-visible:outline-white"
                type="button"
                onClick={() => chooseAuthView("choice")}
              >
                Back to options
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
