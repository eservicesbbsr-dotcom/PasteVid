const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const allowedExtensions = new Set([".mp4", ".webm", ".ogg", ".ogv", ".mov", ".m4v"]);
app.disable("x-powered-by");
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(express.json({ limit: "10kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 40, standardHeaders: "draft-7", legacyHeaders: false }));
app.get("/api/health", (_req,res)=>res.json({ok:true,service:"PasteVid API",version:"2.0.0"}));
app.post("/api/inspect",(req,res)=>{
 const raw=typeof req.body?.url==="string"?req.body.url.trim():"";
 if(!raw||raw.length>2048)return res.status(400).json({ok:false,error:"Please provide a valid video URL."});
 let u;try{u=new URL(raw)}catch{return res.status(400).json({ok:false,error:"The URL format is invalid."})}
 if(!["http:","https:"].includes(u.protocol)||u.username||u.password)return res.status(400).json({ok:false,error:"Only public HTTP/HTTPS URLs without embedded credentials are accepted."});
 const ext=path.extname(u.pathname).toLowerCase();
 if(!allowedExtensions.has(ext))return res.status(422).json({ok:false,type:"webpage",error:"This is not a recognizable direct video-file URL.",guidance:"Use an official download feature or provide a direct media URL you are authorized to save."});
 res.json({ok:true,type:"direct-video",filename:path.basename(u.pathname)||"video",extension:ext.slice(1),message:"Direct video URL format recognized. The browser can attempt playback and download."});
});
app.use(express.static(path.join(__dirname,"public")));
app.listen(PORT,()=>console.log(`PasteVid running on port ${PORT}`));
