"use client";
import { recipes } from "../../../docs/src/generated/recipes";
export default function Catalog() {
  return (
    <main>
      <h1>Rivet tasks</h1>
      {Object.entries(recipes).map(([name, Demo]) => (
        <section data-name={name} key={name}>
          <h2>{name}</h2>
          <Demo />
        </section>
      ))}
    </main>
  );
}
