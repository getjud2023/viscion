"use client";

import { useEffect, useState } from "react";

const words = ["Web App", "Mobile App", "Custom Software", "UI/UX Design"];

export function HeroTypingHeadline() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = words[wordIndex];
    const doneTyping = text === full;
    const doneDeleting = text.length === 0;

    // Smooth, calmer pacing to avoid eye strain.
    let delay = deleting ? 52 : 86;

    if (!deleting && doneTyping) {
      delay = 1700;
    } else if (deleting && doneDeleting) {
      delay = 520;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && doneTyping) {
        setDeleting(true);
        return;
      }

      if (deleting && doneDeleting) {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }

      setText((prev) => (deleting ? prev.slice(0, -1) : full.slice(0, prev.length + 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, text, wordIndex]);

  return (
    <div className="mx-auto mt-8 max-w-4xl text-center">
      <h1 className="type-hero text-white">Your trusted tech partner</h1>
      <p className="type-hero mt-1 min-h-[1.08em] text-white">
        for{" "}
        <span className="bg-gradient-to-r from-white via-brand-100 to-cyan-100 bg-clip-text text-transparent">
          {text || "\u00A0"}
        </span>
        <span className="typing-cursor ml-1 inline-block w-[0.08em] align-[-0.08em] text-brand-100">|</span>
      </p>
    </div>
  );
}
