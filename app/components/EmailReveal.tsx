"use client";

import { useState } from "react";
import { email } from "../links";

export default function EmailReveal() {
  const [revealed, setRevealed] = useState(false);

  return (
    <span aria-live="polite" className="whitespace-nowrap">
      {revealed ? (
        <a href={`mailto:${email}`} className="select-all">
          {email}
        </a>
      ) : (
        <button
          type="button"
          className="cursor-pointer underline decoration-dotted underline-offset-4 hover:text-aqua"
          aria-label="Reveal email address"
          title="Click to reveal email address"
          onClick={() => setRevealed(true)}
        >
          me at gmail.com
        </button>
      )}
    </span>
  );
}
