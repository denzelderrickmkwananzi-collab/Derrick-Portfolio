"use client";

import React, { useState } from "react";

// Set to true once you connect a real backend API route or email service (e.g., Resend / Formspree)
const isBackendConnected = false;
const YOUR_EMAIL = "denzel@example.com";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isBackendConnected) {
      // Honest fallback: opens the user's email client pre-filled instead of faking a network send
      const mailSubject = encodeURIComponent(subject || "Portfolio Inquiry");
      const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${YOUR_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
      return;
    }

    // Replace this block with your real API route or email service call when ready:
    // const response = await fetch("/api/contact", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ name, email, subject, message }),
    // });
    setStatusMessage("Ready to connect to your backend endpoint.");
  };

  return (
    <section
      id="contact-form"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              03 — Send a Message
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Direct <span className="text-[#800020]">Inquiry.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-md pt-1">
              Fill out the fields with your name, email, and project or role
              details.
            </p>

            {!isBackendConnected && (
              <div className="border border-[#1C1C1C] bg-[#1C1C1C] rounded-xl p-4 text-xs font-mono text-[#9A9EA3] leading-relaxed max-w-md">
                Note: Automated form delivery is not connected yet. Submitting
                this form will open your email app with your message pre-filled
                to{" "}
                <span className="text-[#800020] font-semibold">
                  {YOUR_EMAIL}
                </span>
                .
              </div>
            )}
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-[#1C1C1C] border border-[#1C1C1C] rounded-2xl p-6 sm:p-10 space-y-6"
            >
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#9A9EA3] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-[#0B0B0B] border border-[#1C1C1C] focus:border-[#800020] rounded-xl px-4 py-3.5 text-sm text-[#F2F0ED] placeholder-[#9A9EA3]/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#9A9EA3] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-[#0B0B0B] border border-[#1C1C1C] focus:border-[#800020] rounded-xl px-4 py-3.5 text-sm text-[#F2F0ED] placeholder-[#9A9EA3]/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[#9A9EA3] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Junior Developer Role / Project Collaboration"
                  className="w-full bg-[#0B0B0B] border border-[#1C1C1C] focus:border-[#800020] rounded-xl px-4 py-3.5 text-sm text-[#F2F0ED] placeholder-[#9A9EA3]/50 focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#9A9EA3] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full bg-[#0B0B0B] border border-[#1C1C1C] focus:border-[#800020] rounded-xl px-4 py-3.5 text-sm text-[#F2F0ED] placeholder-[#9A9EA3]/50 focus:outline-none transition-colors resize-y"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-sm sm:text-base px-8 py-4 rounded-full transition-colors cursor-pointer"
                >
                  Send Message
                </button>

                {statusMessage && (
                  <p className="text-xs font-mono text-[#9A9EA3]">
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
