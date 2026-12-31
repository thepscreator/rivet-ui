// A self-contained motion study for offline reviews and touch testing.
import { build } from "esbuild";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
const result = await build({
  stdin: {
    resolveDir: process.cwd(),
    loader: "tsx",
    contents: `
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {HorizonDial,AgentBloom,PrismSwitch,DuskSwitch} from '@thepscreator/rivet-ui'
function Study(){
 const [dark,theme]=useState(false),[mode,choose]=useState(1)
 return <main data-night={dark}>
 <header><strong>Rivet UI</strong><span>Optics  /  01</span></header>
 <section>
 <h1>{dark?'Nightfall':'Daybreak'}</h1>
 <div className="lens"><DuskSwitch label="Dark mode" value={dark} onValueChange={theme}/></div>
 <p>Drag the {dark?'moon':'sun'} or tap to change the light.</p>
 </section>
 <footer>
 <article><h2>01　Intensity</h2><HorizonDial label="Creativity" defaultValue={68}/></article>
 <article><h2>02　Mode</h2><PrismSwitch label="Mode" items={['Ask','Plan','Build']} value={mode} onValueChange={choose}/></article>
 <article><h2>03　Agent preview</h2><AgentBloom label={['Question','Sketching','Prototype'][mode]} status={(['waiting','working','complete'] as const)[mode]} detail={['Which audience is this for?','Exploring three layouts for the cover.','The cover is ready for review.'][mode]}/></article>
 </footer>
 </main>
}
createRoot(document.getElementById('root')!).render(<Study/>)
`,
  },
  bundle: true,
  minify: true,
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
});
mkdirSync("dist", { recursive: true });
writeFileSync(
  "dist/optics.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Optics • Rivet UI</title><style>
${readFileSync("ui/styles.css", "utf8")}
body{margin:0;font:16px system-ui}
main{background:#f5efe5;color:#342219;min-height:100svh;padding:0 5vw 42px;box-sizing:border-box;transition:background-color .85s,color .85s}
main[data-night=true]{background:#080b1b;color:#f7edd9}
header,footer{margin:auto;max-width:1120px;border-bottom:1px solid #96766355}
header{display:flex;justify-content:space-between;align-items:center;height:74px}
strong{font-size:24px;letter-spacing:-1.3px}
header span,h2{font:12px monospace;letter-spacing:.13em;text-transform:uppercase}
section{text-align:center;padding:5vh 0}
h1{font:italic clamp(54px,7vw,92px)/1 Georgia,serif;letter-spacing:-.07em;margin:0 0 4vh}
.lens{width:min(570px,87vw);margin:auto}
.lens .rv-dusk{width:100%;box-shadow:0 2px 0 #fff8,0 18px 36px -14px #6620086e,0 0 0 7px #85654e19}
p{margin:30px auto 10px;font-size:14px}
footer{display:grid;grid-template-columns:repeat(3,1fr);gap:4vw;border-top:1px solid #96766355;padding:20px 0}
article{display:grid;justify-items:center;align-items:center;grid-template-rows:auto 200px;min-width:0}
@media(max-width:800px){footer{grid-template-columns:1fr}article:nth-child(2){grid-template-rows:auto 96px}}
@media(prefers-reduced-motion:reduce){main{transition:none}}
</style><div id="root"></div><script>${result.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script></html>`,
);
