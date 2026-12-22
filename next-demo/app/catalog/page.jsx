"use client";
import { examples } from "../../../docs/src/examples";
export default function Catalog() {
  return (
    <main>
      <h1>Rivet UI</h1>
      {Object.entries(examples).map(([name, Demo]) => (
        <section data-name={name} key={name}>
          <h2>{name}</h2>
          <Demo />
        </section>
      ))}
    </main>
  );
}
