"use client";

import {
  useLayoutEffect,
  useRef,
  type ReactNode,
  type TouchEvent,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { pages } from "./navigation";

const mobile = "(width < 64rem)";

export default function PageMotion({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const index = pages.findIndex(({ href }) => href === path);
  const previous = useRef(index);
  const content = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; time: number } | null>(null);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = index;
    start.current = null;
    if (
      from < 0 ||
      index < 0 ||
      from === index ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const direction = Math.sign(index - from);
    const transform = matchMedia(mobile).matches
      ? `translateX(${direction * 48}px)`
      : `translateY(${direction * 24}px)`;
    const animation = content.current?.animate(
      [
        { transform, opacity: 0.35 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 230, easing: "cubic-bezier(.2,0,0,1)" },
    );
    return () => animation?.cancel();
  }, [index]);

  function begin(event: TouchEvent<HTMLDivElement>) {
    start.current = null;
    if (index < 0 || event.touches.length !== 1 || !matchMedia(mobile).matches)
      return;
    const { clientX: x, clientY: y } = event.touches[0];
    // Leave edge swipes to the browser and media controls to the player.
    if (
      x < 28 ||
      x > window.innerWidth - 28 ||
      (event.target as Element).closest(
        "a, button, video, input, textarea, select, [contenteditable]",
      )
    )
      return;
    start.current = { x, y, time: event.timeStamp };
  }

  function finish(event: TouchEvent<HTMLDivElement>) {
    const origin = start.current;
    start.current = null;
    if (
      !origin ||
      event.touches.length ||
      event.timeStamp - origin.time > 650 ||
      !matchMedia(mobile).matches ||
      window.getSelection()?.type === "Range"
    )
      return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - origin.x;
    const dy = touch.clientY - origin.y;
    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 2) return;
    const next = pages[index - Math.sign(dx)];
    if (next) router.push(next.href);
  }

  return (
    <div
      className="flex flex-1 flex-col overflow-x-clip"
      onTouchStart={begin}
      onTouchEnd={finish}
      onTouchCancel={() => {
        start.current = null;
      }}
    >
      <div ref={content} className="flex flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}
