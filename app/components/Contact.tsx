import ExternalLink from "./ExternalLink";
import Image from "next/image";
import { github, email, matrix } from "../links";
export default function Contact({ full = false }: { full?: boolean }) {
  const link = full
    ? "flex items-center gap-2"
    : "flex items-center gap-2 border border-white/13 bg-panel px-3 py-2 text-[13px] font-medium text-ink hover:border-lavender hover:bg-lavender/6 hover:text-lavender wide:px-4 max-[371px]:gap-1 max-[371px]:px-2";
  return (
    <div
      className={
        full
          ? "flex flex-col flex-wrap items-start gap-x-6 gap-y-4 font-mono text-[13px] wide:flex-row wide:items-center"
          : "flex flex-wrap items-center justify-center gap-2.5 wide:gap-3 max-[371px]:gap-2"
      }
    >
      <ExternalLink className={link} href={github}>
        <Image src="/github.svg" width={15} height={15} alt="" />
        GitHub
      </ExternalLink>
      <a className={link} href={"mailto:" + email}>
        <svg
          className="size-4 fill-none stroke-current stroke-[1.7] [stroke-linejoin:round]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        {full ? email : "Email"}
      </a>
      {full && (
        <span className={link}>
          <svg
            className="size-4 fill-none stroke-current stroke-[1.7] [stroke-linejoin:round]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M3 3h18v15H8l-5 4Z" />
          </svg>
          Discord (@vimlinuz)
        </span>
      )}
      <ExternalLink className={link} href={matrix}>
        <svg
          className="size-4 fill-none stroke-current stroke-[1.7] [stroke-linejoin:round]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3 3h15v11H8l-5 4ZM10 17h7l4 4V8" />
        </svg>
        {full ? "@vimlinuz:matrix.org" : "Matrix"}
      </ExternalLink>
    </div>
  );
}
