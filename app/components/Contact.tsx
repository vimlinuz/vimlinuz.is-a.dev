import EmailReveal from "./EmailReveal";
import ExternalLink from "./ExternalLink";
import { SiDiscord, SiGithub, SiMatrix } from "react-icons/si";
import { LuMail } from "react-icons/lu";
import { github, matrix, discord } from "../links";
export default function Contact({ full = false }: { full?: boolean }) {
  const link = full
    ? "flex items-center justify-center gap-2 max-wide:min-h-11 max-wide:min-w-11"
    : "flex items-center gap-2 border border-white/13 bg-panel px-3 py-2 text-[13px] font-medium text-ink hover:border-lavender hover:bg-lavender/6 hover:text-lavender wide:px-4 max-[371px]:gap-1 max-[371px]:px-2";
  const label = full ? "max-wide:sr-only" : undefined;
  return (
    <div
      className={
        full
          ? "flex flex-wrap items-center gap-x-2 gap-y-3 wide:gap-x-5 font-mono text-[13px]"
          : "flex flex-wrap items-center justify-center gap-2.5 wide:gap-3 max-[371px]:gap-2"
      }
    >
      {full && (
        <ExternalLink
          className={link}
          href={discord}
          aria-label="Add @vimlinuz on Discord"
        >
          <SiDiscord size={17} aria-hidden="true" />
          @vimlinuz
        </ExternalLink>
      )}
      <ExternalLink className={link} href={github}>
        <SiGithub size={16} aria-hidden="true" />
        <span className={label}>GitHub</span>
      </ExternalLink>
      <span className="flex items-center gap-2 max-wide:order-last max-wide:w-full">
        <LuMail size={16} aria-hidden="true" />
        <EmailReveal />
      </span>
      <ExternalLink className={link} href={matrix}>
        <SiMatrix size={16} aria-hidden="true" />
        <span className={label}>{full ? "@vimlinuz:matrix.org" : "Matrix"}</span>
      </ExternalLink>
    </div>
  );
}
