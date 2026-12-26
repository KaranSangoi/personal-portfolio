import {build} from 'esbuild';
await build({entryPoints:['contact/runtime/bot-client.mjs'],outfile:'dist/static/contact-bot.js',bundle:true,format:'iife',platform:'browser',minify:true});
