"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function AuthPage(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault(); if(!supabase){setMessage("Add Supabase environment variables first.");return;}
 const {error}=await supabase.auth.signInWithPassword({email,password});
 setMessage(error?error.message:"You are signed in.");}
 return <main className="container" style={{maxWidth:520,padding:"40px 0"}}><div className="panel"><h1>Welcome to OMAYOM</h1><form onSubmit={submit}><label className="field">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label className="field">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="btn">Log in</button></form><p>{message}</p><p className="muted">Account registration and password reset can be added during the next development stage.</p></div></main>;
}
