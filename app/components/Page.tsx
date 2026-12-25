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
      {title && (
        <h1 className="w-fit bg-[linear-gradient(120deg,#ff6b6b,#4ecdc4_36%,#bb86fc_72%,#03dac6)] bg-clip-text text-3xl/9 font-bold tracking-[-0.5px] text-transparent wide:text-[40px]/12 wide:tracking-[-0.8px]">
          {title}
        </h1>
      )}
      {intro && <p className="mt-2 max-w-[60ch] text-base/[1.6]">{intro}</p>}
      {children}
    </main>
  );
}
