"use client";

import { useRef } from "react";
import Link from "next/link";

interface InfoData {
  label: string;
  value: string;
  highlight?: boolean;
  url?: string;
}

export default function About() {
  const infoData: InfoData[] = [
    { label: "", value: "" },
    {
      label: "",
      value:
        "I want to be a systems programmer driven by curiosity for how things work under the hood." +
        "I enjoy building CLI tools, scripting, contributing in open-source porgrams and shaping efficient workflows through a fully customized Linux environment." +
        "Currently pursuing BSc in CSIT, I spend much of my time learning through hands-on experimentation-configuring Linux with Hyprland, maintaining a minimal yet powerful setup with Neovim, nu, and tmux." +
        "When I'm not programming, you'll find me obsessively ricing my setup, tweaking configurations, and tinkering with my system to squeeze out every millisecond of performance.",
    },
    { label: "", value: "" },
    {
      label: "GitHub:",
      value: "https://github.com/vimlinuz",
      highlight: true,
      url: "https://github.com/vimlinuz",
    },
    { label: "Website:", value: "well", highlight: true },
    { label: "Email:", value: "username [at] gmail.com", highlight: true },
    { label: "Discord:", value: "vimlinuz", highlight: true },
    {
      label: "Matrix:",
      value: "@vimlinuz:matrix.org",
      highlight: true,
      url: "https://matrix.to/#/@vimlinuz:matrix.org",
    },
  ];

  return (
    <div className="container about-page">
      <div className="terminal-buttons">
        <Link href="/" className="btn close" style={{ textDecoration: "none" }}>
          <i className="fa-solid fa-xmark"></i>
        </Link>
      </div>
      <h1 className="name">About</h1>
      <div className="header"></div>
    </div>
  );
}
