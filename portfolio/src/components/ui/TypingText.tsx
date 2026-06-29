"use client";

import { useEffect, useState } from "react";

export default function TypingText({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && sub === current) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && sub === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setSub((prev) =>
            deleting
              ? current.substring(0, prev.length - 1)
              : current.substring(0, prev.length + 1)
          );
        },
        deleting ? 45 : 95
      );
    }
    return () => clearTimeout(timeout);
  }, [sub, deleting, index, words]);

  return (
    <span className={className}>
      <span className="text-gradient-cyan">{sub}</span>
      <span className="ml-0.5 inline-block h-[1.05em] w-[3px] translate-y-[3px] animate-pulse bg-primary" />
    </span>
  );
}
