import Image from "next/image";
import { github, email, matrix } from "../links";
export default function Contact({ full = false }: { full?: boolean }) {
  return (
    <div className={full ? "contacts" : "social"}>
      <a href={github}>
        <Image src="/github.svg" width={15} height={15} alt="" />
        GitHub
      </a>
      <a href={"mailto:" + email}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        {full ? email : "Email"}
      </a>
      {full && (
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3h18v15H8l-5 4Z" />
          </svg>
          Discord (@vimlinuz)
        </span>
      )}
      <a href={matrix}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 3h15v11H8l-5 4ZM10 17h7l4 4V8" />
        </svg>
        {full ? "@vimlinuz:matrix.org" : "Matrix"}
      </a>
    </div>
  );
}
