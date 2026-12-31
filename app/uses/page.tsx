import { config, setup, setupIntro } from "../../data/portfolio";
import Gallery from "./Gallery";
export const metadata = { title: "Setup" };
export default function Uses() {
  return (
    <div className="wrap page">
      <div className="row heading">
        <h1>My setup</h1>
        <a href={config}>NixOS config ↗</a>
      </div>
      <p>{setupIntro}</p>
      <Gallery />
      {Object.entries(setup).map(([section, items]) => (
        <section className="tools" key={section}>
          <h2>{section}</h2>
          <dl>
            {items.map(([, name, description, url]) => (
              <div key={name}>
                <dt>{url ? <a href={url}>{name} ↗</a> : name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
