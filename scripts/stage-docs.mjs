// Stage only public assets and the exact package for npm publication.
import { execFileSync } from 'node:child_process'
import { copyFileSync, readFileSync } from 'node:fs'
const pkg=JSON.parse(readFileSync('ui/package.json','utf8'))
const archive=execFileSync('npm',['pack','./ui','--silent'],{encoding:'utf8'}).trim().split('\n').pop()
copyFileSync(archive,'docs/dist/rivet-ui-'+pkg.version+'.tgz')
copyFileSync('docs/vercel.json','docs/dist/vercel.json')
console.log('Release archive:',archive)
