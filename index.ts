import "dotenv/config";import express from"express";import session from"express-session";import cors from"cors";import crypto from"node:crypto";import{readFileSync,existsSync}from"node:fs";import path from"node:path";import{fileURLToPath}from"node:url";
const app=express();app.use(express.json({limit:"1mb"}));app.use(cors({origin:process.env.CLIENT_ORIGIN||"http://localhost:5173",credentials:true}));
app.use(session({name:"nexora.sid",secret:process.env.SESSION_SECRET||"dev-only-change-this",resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:28800000}}));
const API="https://discord.com/api/v10";const ready=()=>["DISCORD_CLIENT_ID","DISCORD_CLIENT_SECRET","DISCORD_REDIRECT_URI","DISCORD_BOT_TOKEN"].every(k=>!!process.env[k]);
app.get("/api/health",(_q,r)=>r.json({ok:true,oauthConfigured:ready()}));
app.get("/api/auth/discord",(q,r)=>{if(!ready())return r.status(503).json({error:"OAuth is not configured. Set server-side .env values."});const state=crypto.randomBytes(24).toString("hex");(q.session as any).oauthState=state;const p=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID!,redirect_uri:process.env.DISCORD_REDIRECT_URI!,response_type:"code",scope:"identify guilds",state});r.redirect(`${API}/oauth2/authorize?${p}`);});
app.get("/api/auth/discord/callback",async(q,r)=>{try{const s=q.session as any;if(!q.query.code||q.query.state!==s.oauthState)return r.status(400).send("OAuth state validation failed");delete s.oauthState;const body=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID!,client_secret:process.env.DISCORD_CLIENT_SECRET!,grant_type:"authorization_code",code:String(q.query.code),redirect_uri:process.env.DISCORD_REDIRECT_URI!});const tr=await fetch(`${API}/oauth2/token`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});if(!tr.ok)throw Error("Token exchange failed");const tok:any=await tr.json();const headers={Authorization:`Bearer ${tok.access_token}`};const [ur,gr]=await Promise.all([fetch(`${API}/users/@me`,{headers}),fetch(`${API}/users/@me/guilds`,{headers})]);if(!ur.ok||!gr.ok)throw Error("Discord profile request failed");s.discordUser=await ur.json();s.guilds=await gr.json();r.redirect((process.env.CLIENT_ORIGIN||"http://localhost:5173")+"/?connected=1");}catch(e){console.error(e);r.status(500).send("Discord connection failed. Check server configuration.");}});
app.get("/api/session",(q,r)=>{const s=q.session as any;if(!s.discordUser)return r.json({connected:false,guilds:[]});const u=s.discordUser;r.json({connected:true,user:{username:u.global_name||u.username,avatar:u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`:null},guilds:s.guilds||[]});});
const templateCatalog=JSON.parse(readFileSync(path.join(process.cwd(),"server/data/templates.json"),"utf8"));
app.get("/api/templates",(_q,r)=>r.json({templates:templateCatalog}));
app.post("/api/guilds/:id/templates/:templateId/preview",async(q,r)=>{
 const s=q.session as any;if(!s.discordUser)return r.status(401).json({error:"Connect Discord first"});
 const g=(s.guilds||[]).find((x:any)=>x.id===q.params.id);if(!g)return r.status(403).json({error:"Server is not available"});
 const p=BigInt(g.permissions||"0");if(!g.owner&&(p&0x20n)===0n&&(p&0x8n)===0n)return r.status(403).json({error:"Manage Server or Administrator permission required"});
 const t=templateCatalog.find((x:any)=>x.id===q.params.templateId);if(!t)return r.status(404).json({error:"Template not found"});
 r.json({preview:true,template:{id:t.id,name:t.name,channels:t.channels,roles:t.roles,features:t.features},message:"Preview only. No Discord changes were made."});
});
app.post("/api/guilds/:id/templates/:templateId/apply",async(q,r)=>{
 const s=q.session as any;if(!s.discordUser)return r.status(401).json({error:"Connect Discord first"});
 const g=(s.guilds||[]).find((x:any)=>x.id===q.params.id);if(!g)return r.status(403).json({error:"Server is not available"});
 const p=BigInt(g.permissions||"0");if(!g.owner&&(p&0x20n)===0n&&(p&0x8n)===0n)return r.status(403).json({error:"Manage Server or Administrator permission required"});
 const t=templateCatalog.find((x:any)=>x.id===q.params.templateId);if(!t)return r.status(404).json({error:"Template not found"});
 if(!process.env.NEXORA_API_URL||!process.env.NEXORA_API_SECRET)return r.status(501).json({error:"Bot apply API is not connected yet. Preview is available; no server changes were made."});
 try{const endpoint=process.env.NEXORA_API_URL.replace(/\/$/,"")+"/api/v1/guilds/"+encodeURIComponent(q.params.id)+"/templates/apply";
 const upstream=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${process.env.NEXORA_API_SECRET}`},body:JSON.stringify({templateId:t.id,requestedBy:s.discordUser.id,template:t})});
 const payload=await upstream.json().catch(()=>({}));if(!upstream.ok)return r.status(upstream.status).json({error:payload.error||"Bot API rejected the template request"});
 r.json({ok:true,result:payload});
 }catch(e){console.error("Template apply failed",e);r.status(502).json({error:"Could not reach the NEXORA bot API"});}
});
app.post("/api/auth/logout",(q,r)=>q.session.destroy(()=>r.json({ok:true})));
app.get("/api/guilds/:id/status",async(q,r)=>{const s=q.session as any;if(!s.discordUser)return r.status(401).json({error:"Connect Discord first"});const g=(s.guilds||[]).find((x:any)=>x.id===q.params.id);if(!g)return r.status(403).json({error:"Server is not available to this Discord user"});const p=BigInt(g.permissions||"0");if(!g.owner&&(p&0x20n)===0n&&(p&0x8n)===0n)return r.status(403).json({error:"Manage Server or Administrator permission required"});const br=await fetch(`${API}/guilds/${q.params.id}`,{headers:{Authorization:`Bot ${process.env.DISCORD_BOT_TOKEN||""}`}});r.json({authorized:true,botPresent:br.ok});});
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const distPath=path.resolve(__dirname,"../dist");
if(existsSync(path.join(distPath,"index.html"))){
 app.use(express.static(distPath));
 app.get("*",(req,res,next)=>{if(req.path.startsWith("/api/"))return next();res.sendFile(path.join(distPath,"index.html"));});
}
const port=Number(process.env.PORT||3000);
app.listen(port,"0.0.0.0",()=>console.log(`NEXORA server listening on ${port}`));