"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, profile } from "../data/portfolio";
export default function Navigation() {
  const path = usePathname();
  return (
    <header className={path === "/" ? "overlay" : ""}>
      <div className="wrap row">
        <Link href="/" aria-label={profile.handle + " home"}>
          <Image width={39} height={39} alt="" src={profile.avatar} />
          {profile.handle}
        </Link>
        <nav className="row" aria-label="Primary">
          {navigation.map(([name, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
