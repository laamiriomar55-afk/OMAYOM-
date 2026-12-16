"use client";
import { useEffect, useState } from "react";
export default function AccountPage(){
 const [theme,setTheme]=useState("system"); const [accent,setAccent]=useState("#2878ff");
 useEffect(()=>{setTheme(localStorage.getItem("omayom-theme")||"system");setAccent(localStorage.getItem("omayom-accent")||"#2878ff");},[]);
 function save(){localStorage.setItem("omayom-theme",theme);localStorage.setItem("omayom-accent",accent);document.documentElement.style.setProperty("--accent",accent);alert("Appearance saved on this device.");}
 return <main className="container" style={{maxWidth:600,padding:"40px 0"}}><div className="panel"><h1>Appearance</h1><label className="field">Theme<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="system">Follow device</option><option value="light">Light</option><option value="dark">Dark (basic preference)</option></select></label><label className="field">Accent color<input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label><button className="btn" onClick={save}>Save settings</button><p className="muted">Settings currently save on this device only.</p></div></main>;
}
