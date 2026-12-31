"use client";
import { useState } from "react";
import { markdownExample } from "../../data/portfolio";
export default function Example() {
  const [checked, setChecked] = useState([true, false]);
  const { title, tasks } = markdownExample;
  return (
    <details>
      <summary>Try a Markdown checklist</summary>
      <div className="example">
        <pre>
          {[
            "# " + title,
            ...tasks.map(
              (task, i) => "- [" + (checked[i] ? "x" : " ") + "] " + task,
            ),
          ].join("\n")}
        </pre>
        <div>
          <strong>{title}</strong>
          {tasks.map((task, i) => (
            <label key={task}>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() =>
                  setChecked(checked.map((x, j) => (j === i ? !x : x)))
                }
              />
              {task}
            </label>
          ))}
        </div>
      </div>
    </details>
  );
}
