"use client";
import Image from "next/image";
import { useState } from "react";
import { captures, video } from "../../data/portfolio";
const path = (name: string) => "/nixos/" + name + ".webp";
export default function Gallery() {
  const [index, select] = useState(0);
  const shot = captures[index];
  return (
    <figure className="gallery">
      {shot ? (
        <a
          aria-label={"Open full size: " + shot[1]}
          href={path(shot[0])}
          target="_blank"
          rel="noreferrer"
        >
          <Image
            width={1920}
            height={1080}
            src={path(shot[0])}
            sizes="(max-width:1240px) 90vw,1120px"
            alt={shot[1]}
            loading="eager"
          />
        </a>
      ) : (
        <video
          playsInline
          autoPlay
          muted
          controls
          aria-label={video.title}
          src={video.src}
        />
      )}
      <figcaption className="row">
        <span aria-live="polite">{shot ? shot[1] : video.title}</span>
        {shot ? (
          <button onClick={() => select(-1)}>
            Watch demo · {video.duration}
          </button>
        ) : (
          <a href={video.original}>Original video ↗</a>
        )}
      </figcaption>
      <div>
        {captures.map(([name, label], i) => (
          <button
            key={name}
            aria-label={label}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <Image width={160} height={90} src={path(name)} alt="" />
          </button>
        ))}
      </div>
    </figure>
  );
}
