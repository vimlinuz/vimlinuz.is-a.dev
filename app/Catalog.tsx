import Example from "./projects/Example";
import {
  LuFileText,
  LuPanelsTopLeft,
  LuTrash2,
  LuNetwork,
  LuImages,
  LuWifi,
  LuSnowflake,
  LuArrowUpRight,
} from "react-icons/lu";
import { projects, github } from "../data/portfolio";
const icons: Record<string, typeof LuFileText> = {
  mdwatch: LuFileText,
  "tmux-sm": LuPanelsTopLeft,
  rmxt: LuTrash2,
  "crane-rs": LuNetwork,
  rustylens: LuImages,
  nmtui: LuWifi,
  nixos: LuSnowflake,
};
export default function Catalog({ selected = false }) {
  const Title = selected ? "h3" : "h2";
  return (
    <div className="catalog">
      {projects.slice(0, selected ? 3 : undefined).map((project) => {
        const Icon = icons[project.name] ?? LuFileText;
        const url = github + "/" + project.name;
        return (
          <article key={project.name}>
            <div className="row">
              <Icon aria-hidden="true" size={32} strokeWidth={1.55} />
              <small>{project.language}</small>
            </div>
            <Title>
              <a href={url}>
                {project.name}
                <LuArrowUpRight aria-hidden="true" size={21} />
              </a>
            </Title>
            <p>{project.description}</p>
            {"link" in project && (
              <a className="detail" href={url + project.link.anchor}>
                {project.link.label} ↗
              </a>
            )}
            {!selected && project.name === "mdwatch" && <Example />}
          </article>
        );
      })}
    </div>
  );
}
