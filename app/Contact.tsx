"use client";
import { SiDiscord, SiGithub, SiMatrix } from "react-icons/si";
import { LuMail } from "react-icons/lu";
import { useState } from "react";
import {
  email,
  github,
  discord,
  matrix,
  profile,
  about,
} from "../data/portfolio";
export default function Contact() {
  const [shown, show] = useState(false);
  const address = shown ? email.join("@") : "";
  return (
    <section id="contact">
      <h2>Get in touch</h2>
      <p>{about.contact}</p>
      <div className="row">
        <a href={discord} aria-label={"Discord @" + profile.handle}>
          <SiDiscord aria-hidden="true" />@{profile.handle}
        </a>
        <a href={github}>
          <SiGithub aria-hidden="true" />
          GitHub
        </a>
        <a href={matrix}>
          <SiMatrix aria-hidden="true" />
          {profile.matrixHandle}
        </a>
        <span aria-live="polite">
          {shown ? (
            <a href={"mailto:" + address}>
              <LuMail aria-hidden="true" />
              {address}
            </a>
          ) : (
            <button onClick={() => show(true)}>
              <LuMail aria-hidden="true" />
              Reveal email address
            </button>
          )}
        </span>
      </div>
    </section>
  );
}
