import type { ReactNode } from "react";
export default function Page({
  title,
  intro,
  children,
}: {
  title?: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[840px] flex-1 px-5 py-8 wide:px-6 wide:py-12">
      {title && <h1 className="sr-only">{title}</h1>}
      {intro && <p className="max-w-[60ch] text-base/[1.6]">{intro}</p>}
      {children}
    </main>
  );
}
