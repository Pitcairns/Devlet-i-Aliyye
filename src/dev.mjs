import {resolve} from 'node:path'
import {spawn} from 'node:child_process'
const args=process.argv.slice(2)
const port=args.includes('--port')?args[args.indexOf('--port')+1]:process.env.PORT||'4173'
// Keep local development config and logs in the checkout, including with a read-only home.
const configRoot=resolve('.wrangler/config')
const runner=spawn(process.execPath,['node_modules/wrangler/bin/wrangler.js','dev','--local','--ip','127.0.0.1','--port',port,'--inspector-port','0'],{stdio:'inherit',env:{...process.env,XDG_CONFIG_HOME:configRoot,WRANGLER_SEND_METRICS:'false'}})
runner.on('exit',code=>process.exitCode=code||0)
