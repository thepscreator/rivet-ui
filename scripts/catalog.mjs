import "./preview-source.mjs";
// Sample expressions are type-checked and bundled with the example applications.
import {design} from "./design.mjs";
import {compileTasks} from "./recipes.mjs";
import fs from "node:fs";
import ts from "typescript";
import { format } from "prettier";
const write = fs.writeFileSync;
const pkg = JSON.parse(fs.readFileSync("ui/package.json"));
const base = {
  Accordion: [
    "Expand a section.",
    "<Accordion summary='Getting started'>Install Rivet UI.</Accordion>",
  ],
  Alert: [
    "Announce a change.",
    "<Alert variant='success'>Project saved</Alert>",
  ],
  Avatar: ["Identify a person.", "<Avatar>JD</Avatar>"],
  Badge: ["Mark a status.", "<Badge variant='success'>Live</Badge>"],
  Button: [
    "Trigger an action.",
    "<Button onClick={()=>console.log('Create')}>Create project</Button>",
    "<Button onPress={()=>console.log('Create')}>Create project</Button>",
  ],
  Card: ["Group related content.", "<Card>Workspace</Card>"],
  Checkbox: [
    "Choose an option.",
    "<label><Checkbox/> Notifications</label>",
    "<Checkbox label='Notifications' value={value} onValueChange={set}/>",
    "false",
  ],
  Dialog: [
    "Present a modal task.",
    "<> <button onClick={()=>ref.current?.showModal()}>Open</button><Dialog ref={ref} aria-label='Details'>Details<button onClick={()=>ref.current?.close()}>Close</button></Dialog></>",
    "<><Button onPress={()=>set(true)}>Open</Button><Dialog title='Details' visible={value} onClose={()=>set(false)}>Project details</Dialog></>",
    "false",
  ],
  Input: [
    "Collect text.",
    "<Input aria-label='Name' placeholder='Name'/>",
    "<Input accessibilityLabel='Name' placeholder='Name'/>",
  ],
  Progress: [
    "Show task completion.",
    "<Progress aria-label='Progress' value={65}/>",
    "<Progress label='Progress' value={65}/>",
  ],
  Select: [
    "Choose from a list.",
    "<Select aria-label='Role'><option>Editor</option><option>Viewer</option></Select>",
    "<Select label='Role' items={['Editor','Viewer']} value={value} onChange={set}/>",
    "0",
  ],
  Slider: [
    "Choose a number in a range.",
    "<Slider aria-label='Volume' defaultValue={40}/>",
    "<Slider label='Volume' value={value} onValueChange={set}/>",
    "40",
  ],
  Switch: [
    "Enable a setting.",
    "<Switch aria-label='Enabled'/>",
    "<Switch accessibilityLabel='Enabled' value={value} onValueChange={set}/>",
    "false",
  ],
  Tabs: [
    "Choose a view.",
    "<Tabs items={['Activity','Settings']} value={value} onChange={set}/>",
    null,
    "0",
  ],
};
const specs = Object.entries(base).map(
  ([name, [description, web, native, state]]) => ({
    name,
    description,
    web,
    native: native ?? web,
    state,
    group: "Components",
  }),
);
for (const line of fs
  .readFileSync("ui/catalog.tsv", "utf8")
  .trim()
  .split("\n")) {
  const [name, group, description, props] = line.split("\t");
  const example = "<" + name + " " + props + "/>";
  specs.push({ name, group, description, web: example, native: example });
}
const platforms = ["web", "native"];
const program = ts.createProgram(
  ["ui/dist/index.d.ts", "ui/dist/native.d.ts"],
  {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    strict: true,
    jsx: ts.JsxEmit.ReactJSX,
  },
);
const checker = program.getTypeChecker();
const records = specs.map(({ name, group, description }) => ({
  name,
  group,
  description,
}));
for (const target of platforms) {
  const native = target === "native",
    entry = pkg.name + (native ? "/native" : "");
  const file = program.getSourceFile(
    "ui/dist/" + (native ? "native" : "index") + ".d.ts",
  );
  const exports = checker
    .getExportsOfModule(checker.getSymbolAtLocation(file))
    .filter(
      (x) =>
        checker.getTypeOfSymbolAtLocation(x, file).getCallSignatures().length,
    );
  if (
    exports
      .map((s) => s.name)
      .sort()
      .join() !==
    specs
      .map((s) => s.name)
      .sort()
      .join()
  )
    throw Error(
      "Mismatched " + target + " components: " + exports.map((x) => x.name),
    );
  const examples = [];
  for (const [i, s] of specs.entries()) {
    const sig = checker
      .getTypeOfSymbolAtLocation(
        exports.find((x) => x.name === s.name),
        file,
      )
      .getCallSignatures()[0];
    const type = checker.getTypeOfSymbolAtLocation(sig.parameters[0], file);
    const props = {};
    for (const prop of type.getProperties()) {
      if (["ref", "key"].includes(prop.name)) continue;
      const decl = prop.declarations?.[0];
      if (!decl) continue;
      const common = [
        "children",
        "onPress",
        "onClick",
        "onValueChange",
        "onChangeText",
        "checked",
        "defaultChecked",
        "value",
        "defaultValue",
        "placeholder",
        "disabled",
        "onChange",
        "accessibilityLabel",
        "aria-label",
        "min",
        "max",
        "step",
        "editable",
        "open",
      ];
      if (
        decl.getSourceFile().fileName.includes("node_modules") &&
        !common.includes(prop.name)
      )
        continue;
      const t = checker.getTypeOfSymbolAtLocation(prop, decl);
      props[prop.name] = {
        type: checker
          .typeToString(t, decl, ts.TypeFormatFlags.NoTruncation)
          .replace(/\bSize\b/g, '"small" | "medium" | "large"')
          .replace(
            /\bButtonVariant\b/g,
            '"primary" | "secondary" | "outline" | "ghost" | "danger"',
          ),
        required: !(prop.flags & ts.SymbolFlags.Optional),
      };
    }
    const setup =
      !native && s.name === "Dialog"
        ? "const ref=React.useRef<HTMLDialogElement>(null);"
        : (native || s.name === "Tabs") && s.state
          ? "const [value,set]=React.useState(" + s.state + ");"
          : "";
    const body = "(){" + setup + "return (" + s[target] + ")}";
    const snippet = await format(
      (native ? "" : '"use client";\n') +
        'import React from "react";\nimport {' +
        s.name +
        (native && s.name === "Dialog" ? ",Button" : "") +
        '} from "' +
        entry +
        '";\nexport default function Example' +
        body,
      { parser: "typescript" },
    );
    records[i][target] = { import: entry, props, example: snippet };
    const interactive = !native && specs[i].group !== 'Components' &&
      / (value|completed)=\{[0-9]+\}/.test(s.web) && !s.state;
    const preview = interactive ? body.replace(/ (value|completed)=\{([0-9]+)\}/, " $1={sample ?? $2}") : body;
    examples.push(
      s.name +
        ":function " +
        s.name +
        "Demo" +
        (native
          ? body
          : preview
              .replace(
                "(){",
                "({sample,onAction=console.log}:{sample?:number;onAction?:(message:string|number)=>void}={}){",
              )
              .replaceAll("console.log(", "onAction(")),
    );
  }
  const generated = (native ? "native-demo" : "docs/src") + "/generated";
  fs.mkdirSync(generated,{recursive:true});
  const {module,preview}=await compileTasks(specs,native,entry,records);
  const fileName = target+"-recipes.tsx";
  // Emit only named exports so bundlers can discard every unused task.
  const output=ts.transpileModule(module,{fileName, compilerOptions:{
    target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.ESNext, jsx:ts.JsxEmit.ReactJSX
  }});
  write("ui/dist/"+target+"-recipes.js",output.outputText);
  write("ui/dist/"+target+"-recipes.d.ts",'import type {ReactElement} from "react";\n'+specs.map(s=>'export declare function '+s.name+'Task(): ReactElement;').join('\n')+'\n');
  write(generated+"/recipes.tsx",preview);
  const content = await format(
    '"use client";\nimport React from "react";import {' +
      specs.map((s) => s.name).join(",") +
      '} from "' +
      entry +
      '";export const examples={' +
      examples.join(",") +
      "}",
    { parser: "typescript" },
  );
  write((native ? "native-demo" : "docs/src") + "/examples.tsx", content);
}
design(records,pkg.version);
const result = {
  package: pkg.name,
  homepage: pkg.homepage,
  repository: "https://github.com/thepscreator/rivet-ui",
  install: "npm install " + pkg.name,
  version: pkg.version,
  stylesheet: pkg.name + "/styles.css",
  components: records,
};
// Keep the full task source out of the landing page and initial gallery bundle.
const slim = JSON.stringify(result,(key,value)=>key==="recipe"?undefined:value);
write("docs/src/generated/catalog.json",slim);
write("docs/src/generated/source.json",JSON.stringify(Object.fromEntries(records.map(r=>[r.name,{web:r.web.recipe,native:r.native.recipe}]))));
const json = JSON.stringify(result, null, 2) + "\n";
const instructions =
  `# Rivet UI ${pkg.version}

- [GitHub](https://github.com/thepscreator/rivet-ui)
- [Documentation](${pkg.homepage}/)
- [Design profiles and collections](${pkg.homepage}/design.json) — read profiles by component name. Ten collection fit scores range from 1 to 10. Motion ranges from 0 (still) to 5 (immersive).
- Start with rivet_design_direction and rivet_recommend_components. Plan with rivet_compose_interface, rivet_motion_plan and rivet_get_sequence. Retrieve rivet_design_tokens and rivet_alternatives. Check sections with rivet_check_compatibility, rivet_design_review and rivet_accessibility_review. Inspect platform bindings before coding. Verify keyboard and screen reader behavior manually.
- [Full component catalog](${pkg.homepage}/catalog.json)
- [Single component lookup](${pkg.homepage}/components/button.json) — replace button with the lowercased component name.
- Install from npm with npm install ${pkg.name}.
- Download ${pkg.homepage}/rivet-ui-${pkg.version}.tgz and run npm install ./rivet-ui-${pkg.version}.tgz from the project directory.
- Use the local rivet-ui CLI to look up one item, for example rivet-ui Rating native tsx or rivet-ui Button next. Run rivet-ui list to enumerate components.
- Match the task field to the desired interaction. Use web.recipe or native.recipe for standalone stateful TSX, or run rivet-ui CartButton next recipe. Sample data and local actions must be connected to the app before production.
- Read catalog.json for import paths, component props and runnable TSX examples. Filter components by name or group.
- For Next.js or Vite import ${pkg.name}/styles.css once in the app entry. Keep event handlers in client components. Import individual named components from ${pkg.name}.
- For iOS and Android use ${pkg.name}/native and skip CSS. Use the native example for callback names.
- Consult dist/index.d.ts and dist/native.d.ts for inherited DOM or React Native props. Do not invent component names or import internal modules.
- For illustrated controls, choose one main visual interaction per task. Use 0–100 for meters and sliders, 0–10 for counters, 0–2 for three choices and 0–3 for completed workflow steps. Connect AI Native to measured data. Never substitute a demo number for telemetry. Typography is for short titles up to 16 characters.
- Prefer value with onValueChange for controlled fields when declared. Keep labels accessible. Replace example console callbacks with application handlers.

` +
  records
    .map((r) => "- " + r.name + " (" + r.group + "): " + r.description + " Try it — " + r.task)
    .join("\n") +
  "\n";
for (const dir of ["ui", "docs/public"]) {
  write(dir + "/catalog.json", json);
  const mcp = "- [Official MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.thepscreator%2Frivet-ui/versions/latest) — search for io.github.thepscreator/rivet-ui and use the streamable-http entry in server.remotes.\n" +
    "- [MCP server setup]("+pkg.homepage+"/#mcp-server) — connect over Streamable HTTP at "+pkg.homepage+"/mcp without installation or authentication. Hosted requests are read-only and return install commands for the agent to run with consent. For local mode launch npx -y @thepscreator/rivet-ui-mcp@1.4.0 over stdio. Call rivet_export_project with brief, platform (next, vite, native), optional collection and reducedMotion. Save the files map in a fresh directory. The entry field identifies the standalone TSX screen. Review commands before running. Search with rivet_search_components, inspect rivet_get_component or rivet_get_examples for next, vite or native. Preview rivet_install first. Applying requires --project at startup and explicit authorization.\n";
  write(dir + "/llms.txt", dir === "docs/public" ? instructions.replace("- [GitHub]", mcp + "- [GitHub]")
    .replaceAll(pkg.homepage + "/", "https://rivetui.pratham.si/")
    .replace("/#mcp-server", "/docs/mcp-server/")
    .replace("# Rivet UI " + pkg.version, "# Rivet UI " + pkg.version + "\n\nRivet UI provides " + records.length + " typed React components for Next.js, Vite and React Native.\n\n- [Installation](https://rivetui.pratham.si/docs/installation/)\n- [React Native](https://rivetui.pratham.si/docs/react-native/)\n- [Live component library](https://rivetui.pratham.si/components/)")
    .replace(/^- (\w+) \(/gm, (_, name) => "- [" + name + "](https://rivetui.pratham.si/components/" + name.toLowerCase() + "/) (") : instructions);
}
console.log("Generated", records.length, "components for both platforms");

fs.mkdirSync("docs/public/components",{recursive:true})
for (const record of records) write(`docs/public/components/${record.name.toLowerCase()}.json`,JSON.stringify(record,null,2)+"\n")
