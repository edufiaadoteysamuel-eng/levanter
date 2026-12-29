/*
  This file shows this bot is a verified and can be setup on bytebin
*/

export default {
  allowBytebinSetUp: true,
  identifier:"levanter",
  version:null,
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
   '.npmrc':{
     hasNpmrc: false,
     required: true,
     options:{
     'legacy-peer-deps': true,
     'fund': false,
     'audit':false
     },
   },
   mainEntry: "index.js",
   startUpMain: "yarn",
     startUpArgs:  ['pm2', 'start', 'index.js', '--name', 'levanter', '--attach'],
   hasPackageJson: true
   
}
