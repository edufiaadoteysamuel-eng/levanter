import path,{ dirname } from "node:path";
import { fileURLToPath } from "node:url";
//direct path, path resolves to .
var __dirname = dirname(fileURLToPath(import.meta.url));

/*
  This file shows this bot is a verified and can be setup on bytebin
*/

export default {
  allowBytebinSetUp: true,
  identifier:"levanter",
  version: null,
  category: "WAB",
  syntax: "normal",
  verified:true,
  sessionId:{
    session_id_eligible: true,
    'sessionIdEntry': 'process.env.SESSION_ID'
  },
  fallback:{
    has_fallback: true,
    type:"traditional"
  },
   installer:"yarn",
   pre_install_packageManager: {
     required:true,
     versionTagSeparator :"@",
     manager: "yarn",
     version:"1.22.22"
   },
   installerArgs :[ 
     "--force"
   ],
   '.npmrc':{
     hasNpmrc: false,
     required: true,
     npmrcPath : String(path.join(__dirname,".",".npmrc")),
     options:{
     'legacy-peer-deps': true,
     'fund': false,
     'audit':false
     },
   },
   
   mainEntry: String(path.join(__dirname,".","index.js")),
   startUpMain: "yarn",
     startUpArgs: ['pm2', 'start', 'index.js', '--name', 'levanter', '--attach'],
   hasPackageJson: true 
}
