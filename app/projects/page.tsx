import Catalog from "../Catalog";
import { profile } from "../../data/portfolio";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <div className="wrap page">
      <div className="row heading">
        <h1>Projects</h1>
        <a href={profile.repositories}>All repositories ↗</a>
      </div>
      <Catalog />
    </div>
  );
}
