"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function SellPage(){
 const [title,setTitle]=useState(""); const [description,setDescription]=useState(""); const [price,setPrice]=useState(""); const [country,setCountry]=useState(""); const [message,setMessage]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault(); if(!supabase){setMessage("Supabase is not configured yet.");return;}
 const {data:{user}}=await supabase.auth.getUser(); if(!user){setMessage("Please log in first.");return;}
 const {error}=await supabase.from("listings").insert({seller_id:user.id,title,description,price:Number(price),currency:"EUR",country});
 setMessage(error?error.message:"Listing created.");}
 return <main className="container" style={{maxWidth:650,padding:"40px 0"}}><div className="panel"><h1>Sell on OMAYOM</h1><form onSubmit={submit}>
 <label className="field">Product title<input value={title} onChange={e=>setTitle(e.target.value)} required/></label>
 <label className="field">Description<textarea value={description} onChange={e=>setDescription(e.target.value)} required/></label>
 <label className="field">Price<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} required/></label>
 <label className="field">Country<input value={country} onChange={e=>setCountry(e.target.value)} required/></label>
 <button className="btn">Publish listing</button></form><p>{message}</p></div></main>;
}
