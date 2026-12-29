/*
  This file shows this bot is a verified and can be setup on bytebin
*/

export default {
  identifier:"levanter",
  version:null,
  category: "WAB",
  syntax: "normal",
  verified:true,
  sessionId:{
    session_id_eligible: true,
    'sessionIdEntry': process.env.SESSION_ID
  },
  fallback:{
    has_fallback: true,
    type:"traditional"
  },
   installType:"yarn",
   '.npmrc':{
     required: true,
     'legacy-peer-deps': true
   },
   mainEntry: "index.js",
   hasPackageJson: true
   
}
