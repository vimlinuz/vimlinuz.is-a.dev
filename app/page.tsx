"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { getRandomContentPair } from "./lib/randomContent";
import NixWebring from "./components/NixWebring";

export interface HistoryEntry {
  command: string;
  output: string;
}

export default function Home() {
  const [randomContent] = useState(getRandomContentPair);

  return (
    <div className="container">
      <div className="terminal-buttons">
        <div
          className="btn close"
          onClick={() => self.close()}
          title="This might not work on every browser sorry ;("
          style={{ textDecoration: "none" }}
        >
          <i className="fa-solid fa-xmark"></i>
        </div>
      </div>
      <div className="header">
        <div className="profile-photo">
          <Image src="/vimlinuz.png" alt="vimlinuz" width={120} height={120} />
        </div>
        <h1 className="name">VIMLINUZ</h1>
      </div>

      <div className="randomContent">
        <div>{randomContent.title}</div>
        <div>{randomContent.bio}</div>
      </div>

      <nav className="nav">
        <Link href="/projects">Projects</Link>
        <Link href="/about">About me</Link>
      </nav>

      <NixWebring />
    </div>
  );
}
