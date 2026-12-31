import React, { useState } from "react";
import { recipes } from "./generated/recipes";
import catalog from "./generated/catalog.json";
import source from "./generated/source.json";

export default function Task({
  name,
  block,
}: {
  name: keyof typeof recipes;
  block: (text: string) => React.ReactNode;
}) {
  const [revision, reset] = useState(0);
  const [mode, set] = useState<"preview" | "web" | "native">("preview");
  const Recipe = recipes[name];
  return (
    <>
      <div className="task-modes">
        {(["preview", "web", "native"] as const).map((key, i) => (
          <button
            key={key}
            aria-pressed={mode === key}
            onClick={() => set(key)}
          >
            {["Try it", "Web code", "Native code"][i]}
          </button>
        ))}
        {mode === "preview" && (
          <button onClick={() => reset((n) => n + 1)}>Reset</button>
        )}
      </div>
      <div hidden={mode !== "preview"}>
        <div className="task-view">
          <Recipe key={revision} />
        </div>
      </div>
      {mode !== "preview" && (
        <>
          <p>Use the ready-made example</p>
          {block(
            catalog.components.find((c) => c.name === name)![mode].recipeImport,
          )}
          <p>Or adapt the source</p>
          {block(source[name][mode])}
        </>
      )}
    </>
  );
}
