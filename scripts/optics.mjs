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
import {PrintStudio} from './docs/src/print-studio'
import {DuskSwitch} from '@thepscreator/rivet-ui'
function Study(){
 const [dark,theme]=useState(false)
 return <main data-night={dark}>
 <header><strong>Rivet UI</strong><span>Optics  /  01</span></header>
 <section>
 <h1 aria-label={dark?'Nightfall':'Daybreak'}><span>Daybreak</span><span>Twilight</span><span>Nightfall</span></h1>
 <div className="lens"><DuskSwitch label="Dark mode" value={dark} onValueChange={theme} onProgressChange={fraction=>document.documentElement.style.setProperty('--night',String(fraction))}/></div>
 <p>Drag the sky or tap to change the light.</p>
 </section>
 <footer>
 <h2>02　Print studio</h2>
 <PrintStudio/>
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
main{
 --edge:calc(var(--night,0) * 136% - 18%);
 --day:#f5efe5;--sky:#080b1b;
 background:linear-gradient(90deg,var(--sky) calc(var(--edge) - 18%),#2e2950 calc(var(--edge) - 8%),#905675 calc(var(--edge) - 2%),#ff9562 var(--edge),#ffcf94 calc(var(--edge) + 4%),var(--day) calc(var(--edge) + 18%));
 min-height:100svh;padding:0 5vw 42px;box-sizing:border-box;isolation:isolate
}
header strong,header span,h1 span,h2,p{
 color:transparent;background:linear-gradient(90deg,#fff9ee calc(var(--edge) - 1.2%),#211323 calc(var(--edge) - 1.2%)) fixed;
 background-clip:text;-webkit-background-clip:text
}
h1{display:grid}
h1 span{grid-area:1/1;padding:.12em 0;margin:-.12em 0}
h1 span:first-child{opacity:clamp(0, 2 - var(--night,0) * 5, 1)}
h1 span:last-child{opacity:clamp(0, var(--night,0) * 5 - 3, 1)}
h1 span:nth-child(2){opacity:clamp(0, min(var(--night,0) * 5 - 1, 4 - var(--night,0) * 5), 1)}
@media(forced-colors:active){header strong,header span,h1 span,h2,p{color:CanvasText}}
header,footer{margin:auto;max-width:1120px;border-bottom:1px solid #96766355}
header{display:flex;justify-content:space-between;align-items:center;height:74px}
strong{font-size:24px;letter-spacing:-1.3px}
header span,h2{font:12px monospace;letter-spacing:.13em;text-transform:uppercase}
section{text-align:center;padding:5vh 0}
h1{font:italic clamp(54px,7vw,92px)/1 Georgia,serif;letter-spacing:-.07em;margin:0 0 4vh}
.lens{width:min(570px,87vw);margin:auto}
.lens .rv-dusk{width:100%;box-shadow:0 2px 0 #fff8,0 18px 36px -14px #6620086e,0 0 0 7px #85654e19}
p{margin:30px auto 10px;font-size:14px}
footer{border-top:1px solid #96766355;padding:24px 0}
${readFileSync("docs/src/print-studio.css","utf8")}
@media(prefers-reduced-motion:reduce){main{transition:none}}
</style><div id="root"></div><script>${result.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script></html>`,
);
