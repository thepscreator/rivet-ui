import { fragments as src } from "./preview.generated.js";

type Catalog = {
  version: string;
  components: readonly {
    name: string;
    web: { example: string };
    native: { example: string };
  }[];
};
type Target = "next" | "vite" | "native";
export type Selection = {
  brief: string;
  collection: string;
  palette: readonly string[];
  radius: number;
  reduced: boolean;
  layout: readonly { name: string }[];
  motion: readonly { name: string; durationMs: number }[];
};
const nativeSave = `function save() {
  frame.current?.toDataURL(async (data: string) => {
    try {
      const file = new File(Paths.cache, "rivet-frame-" + take + ".png");
      file.write(data, { encoding: "base64" });
      await shareAsync(file.uri, { mimeType: "image/png" });
      announce("Frame " + take + " exported");
    } catch { announce("Unable to share the frame on this device."); }
  });
}`;
function nativeFrame() {
  return src.frame
    .replace('className="scene-frame"', 'width="100%" height={180}')
    .replace('role="img"', "accessible")
    .replace("aria-label", "accessibilityLabel")
    .replace(
      /<(\/?)(svg|circle|rect|path|defs|linearGradient|stop)\b/g,
      (_, slash, tag) => "<" + slash + tag[0].toUpperCase() + tag.slice(1),
    );
}
const literal = (v: unknown) =>
  JSON.stringify(v)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
function indent(code: string) {
  return code
    .split("\n")
    .map((s) => (s ? "  " + s : s))
    .join("\n");
}

// Only include declarations transitively referenced by selected JSX.
function state(source: string, native: boolean) {
  const defs = src.variables.map((v) => {
    if (native && v.names[0] === "save") return { ...v, code: nativeSave };
    if (native && v.names[0] === "frame")
      return { ...v, code: "const frame = useRef<Svg>(null);" };
    return v;
  });
  const used = new Set(source.match(/\w+/g));
  const include = new Set<(typeof defs)[number]>();
  let size;
  do {
    size = include.size;
    for (const v of defs)
      if (!include.has(v) && v.names.some((n) => used.has(n))) {
        include.add(v);
        for (const word of v.code.match(/\w+/g) ?? []) used.add(word);
      }
  } while (size !== include.size);
  return defs
    .filter((d) => include.has(d))
    .map((d) => d.code)
    .join("\n");
}

export function exportProject(
  input: Selection,
  platform: Target,
  catalog: Catalog,
) {
  const native = platform === "native",
    next = platform === "next";
  const { brief, palette, collection, radius, reduced } = input;
  const names = [...new Set(input.layout.map((x) => x.name))];
  const has = (name: string) => names.includes(name);
  const studio =
    has("Aperture") || (has("PromptForge") && has("TemperatureFlame"));
  const shop = has("CartButton") && has("NumberInput");
  const wellness =
    has("Checklist") && /sleep|wellness|meditat|calm/i.test(brief);
  const flags: Record<string, boolean> = {
    "": true,
    studio,
    shop,
    wellness,
    form: has("Input") && has("Button"),
    audio: has("SeekBar") && has("Waveform"),
    'has("ChatComposer")': has("ChatComposer"),
    'has("DataTable")': has("DataTable"),
  };
  const priority = has("DataTable")
    ? ["Stat", "SearchInput", "DataTable", "Pagination"]
    : wellness
      ? ["Stat", "VineProgress", "Checklist", "Countdown"]
      : shop
        ? ["PricingCard", "NumberInput", "Stat", "CartButton", "ConfirmButton"]
        : [];
  const ordered = [...new Set([...priority.filter(has), ...names])];
  const imports = new Set<string>(),
    helpers: string[] = [];
  const parts: Record<string, { when: string; jsx: string }[]> = src.parts;
  const body = ordered
    .map((name) => {
      const entry = catalog.components.find((c) => c.name === name);
      if (!entry || !/^\w+$/.test(name)) throw Error("Unknown component");
      let jsx = parts[name]?.find((p) => flags[p.when])?.jsx;
      if (jsx) {
        imports.add(name);
        if (native) {
          if (name === "Input")
            jsx =
              '<Input accessibilityLabel="Display name" placeholder="Display name" value={nickname} onChangeText={v=>{rename(v);announce("")}} />';
          if (name === "Checkbox")
            jsx =
              '<Checkbox label="Keep this session" value={remember} onValueChange={rememberName} />';
          if (name === "Button") jsx = jsx.replace("onClick", "onPress");
          if (name === "DownloadButton")
            jsx = jsx.replace("Save SVG", "Share PNG");
        }
      } else {
        const example = entry[native ? "native" : "web"].example;
        const match = example.match(
          /import \{([^}]+)\} from "@thepscreator\/rivet-ui[^"]*";/,
        );
        if (!match) throw Error("Missing imports for " + name);
        match[1].split(",").forEach((n) => imports.add(n.trim()));
        const code = example
          .slice(example.indexOf("export default function Example()"))
          .replace(
            "export default function Example()",
            "function Demo" +
              name +
              "({notify}: {notify:(value:unknown)=>void})",
          )
          .replaceAll("console.log(", "notify(");
        helpers.push(code);
        jsx = "<Demo" + name + " notify={v=>announce(String(v))} />";
      }
      const duration =
        input.motion.find((m) => m.name === name)?.durationMs ?? 0;
      return native
        ? `<View style={{gap: 8, alignItems: "stretch"}}>\n${indent(jsx)}\n</View>`
        : `<div data-part="${name}" style={{"--timing":"${duration}ms"} as React.CSSProperties}>\n${indent(jsx)}\n</div>`;
    })
    .join("\n");
  const frame = studio ? (native ? nativeFrame() : src.frame) : "";
  const share = native && studio && has("DownloadButton");
  const setup = state([frame, body, src.status].join("\n"), native);
  const styles = `#live-preview {box-sizing:border-box;font:15px/1.5 system-ui;max-width:1280px;margin:auto;--paper:${palette[0]};--print:${palette[1]};--foil:${palette[2]};--rv-radius:${radius}px}
#live-preview *,#live-preview *::before,#live-preview *::after{box-sizing:border-box}
${src.css}`;
  const screen = native
    ? `<ScrollView style={{flex:1,backgroundColor:palette[0]}} contentContainerStyle={{padding:20,paddingVertical:64,gap:18}} keyboardShouldPersistTaps="handled">
  <Text style={{color:palette[2]}}>{collection}</Text>
  <Text style={{color:palette[1],fontSize:26,fontWeight:"600"}}>{brief}</Text>
  ${frame}
${indent(body)}
  <Text accessibilityLiveRegion="polite" style={{color:palette[2]}}>{${src.status}}</Text>
</ScrollView>`
    : `<main id="live-preview" data-still={${reduced}}>
  <style>{styles}</style>
  <div className="scene-window">
    <div className="scene-meta">{collection} / Interactive sample</div>
    <div className="scene-title">{brief}</div>
    ${frame}
    <div className="scene-parts" data-studio={${studio}}>
${indent(indent(indent(body)))}
    </div>
    <div role="status" className="scene-status">{${src.status}}</div>
  </div>
</main>`;
  const source = [
    next ? '"use client";' : "",
    'import React, { useState, useRef } from "react";',
    native
      ? 'import { ScrollView, Text, View } from "react-native";'
      : 'import "@thepscreator/rivet-ui/styles.css";',
    native && studio
      ? 'import Svg, { Circle, Rect, Path, Defs, LinearGradient, Stop } from "react-native-svg";'
      : "",
    share
      ? 'import { File, Paths } from "expo-file-system";\nimport { shareAsync } from "expo-sharing";'
      : "",
    `import { ${[...imports].sort().join(", ")} } from "@thepscreator/rivet-ui${native ? "/native" : ""}";`,
    `\nconst names: string[] = ${literal(names)};\nconst brief = ${literal(brief)};\nconst collection = ${literal(collection)};\nconst palette = ${literal(palette)};`,
    ...helpers,
    `\nexport default function App() {\n${indent(setup)}\n  return (\n${indent(indent(screen))}\n  );\n}\n`,
    native ? "" : "const styles = `" + styles + "`;\n",
  ]
    .filter(Boolean)
    .join("\n");
  const entry = next ? "app/page.tsx" : "App.tsx";
  const files: Record<string, string> = { [entry]: source };
  const dependencies: Record<string, string> = {
    "@thepscreator/rivet-ui": catalog.version,
    react: native ? "19.2.0" : "^19.2.0",
  };
  const devDependencies: Record<string, string> = {
    typescript: "~5.9.3",
    "@types/react": native ? "~19.2.0" : "^19",
  };
  const scripts = native
    ? {
        start: "expo start",
        ios: "expo start --ios",
        android: "expo start --android",
      }
    : next
      ? { dev: "next dev", build: "next build", start: "next start" }
      : { dev: "vite", build: "vite build", preview: "vite preview" };
  if (native) {
    Object.assign(dependencies, {
      expo: "~55.0.32",
      "react-native": "0.83.10",
    });
    if (studio) dependencies["react-native-svg"] = "15.15.3";
    if (share)
      Object.assign(dependencies, {
        "expo-file-system": "~55.0.26",
        "expo-sharing": "~55.0.25",
      });
    files["index.js"] =
      'import { registerRootComponent } from "expo";\nimport App from "./App";\nregisterRootComponent(App);\n';
    files["app.json"] = JSON.stringify(
      {
        expo: {
          name: "Rivet preview",
          slug: "rivet-preview",
          version: "1.0.0",
        },
      },
      null,
      2,
    );
  } else {
    dependencies["react-dom"] = "^19.2.0";
    devDependencies["@types/react-dom"] = "^19";
    if (next) {
      dependencies.next = "^16.5.3";
      devDependencies["@types/node"] = "^24";
      files["app/layout.tsx"] =
        'import React from "react";\nexport default function Layout({children}:{children: React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}\n';
    } else {
      devDependencies.vite = "^7.3.8";
      files["index.html"] =
        '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rivet preview</title></head><body style="margin:0"><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>';
      files["main.tsx"] =
        'import React from "react";\nimport { createRoot } from "react-dom/client";\nimport App from "./App";\ncreateRoot(document.getElementById("root")!).render(<App />);\n';
    }
  }
  files["package.json"] =
    JSON.stringify(
      {
        name: "rivet-preview",
        version: "1.0.0",
        private: true,
        ...(native ? { main: "index.js" } : {}),
        scripts,
        dependencies,
        devDependencies,
      },
      null,
      2,
    ) + "\n";
  files["tsconfig.json"] =
    JSON.stringify(
      native
        ? { extends: "expo/tsconfig.base", compilerOptions: { strict: true } }
        : {
            compilerOptions: {
              target: "ES2022",
              jsx: "react-jsx",
              module: "ESNext",
              moduleResolution: "bundler",
              strict: true,
              skipLibCheck: true,
              noEmit: true,
              esModuleInterop: true,
            },
          },
      null,
      2,
    ) + "\n";
  const commands = ["npm install", native ? "npm start" : "npm run dev"];
  files["README.md"] = [
    "# Rivet preview",
    "Use Node.js 22.13+ and npm.",
    "```sh",
    ...commands,
    "```",
    "Edit `" + entry + "`. Sample interactions run locally.",
    native
      ? "Open with an Expo SDK 55 compatible client or emulator. Native animations follow device preferences."
      : "Run `npm run build` for production.",
  ].join("\n\n");
  return { platform, entry, commands, components: ordered, files };
}
