import {
  about,
  profile,
  interests,
  github,
  contributions,
} from "../../data/portfolio";
import Contact from "../Contact";
import Image from "next/image";
export const metadata = { title: "About" };
function linked(text: string) {
  return text.split(/\b(mdwatch|tmux-sm|wordpilot)\b/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={github + "/" + part}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}
export default function About() {
  return (
    <div className="wrap page">
      <div className="bio">
        <aside>
          <a href={github}>
            <Image
              src={profile.avatar}
              width={210}
              height={210}
              alt={profile.name}
            />
          </a>
          <h2>Interests</h2>
          {interests.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </aside>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.intro}</p>
          <p>{about.study}</p>
          <p>{linked(about.tools)}</p>
          <p>{about.keyboard}</p>
          <h2>Currently learning</h2>
          <p>{linked(about.learning)}</p>
          <h2>Open source</h2>
          <p>{about.open}</p>
          <a href={contributions}>View GitHub contributions ↗</a>
        </div>
      </div>
      <Contact />
    </div>
  );
}
