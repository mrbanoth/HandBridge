"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Filter, ArrowRight, Plus, MapPin } from "lucide-react";
import RequestCard from "@/components/RequestCard";
import { categories, HelpRequest } from "@/lib/data";
import {getRequests} from "@/lib/store";
export default function RequestsPage(){
 const [all,setAll]=useState<HelpRequest[]>([]);const [query,setQuery]=useState("");const [category,setCategory]=useState("All");const [type,setType]=useState("All");
 useEffect(()=>{const load=()=>setAll(getRequests());load();window.addEventListener("handbridge:update",load);return()=>window.removeEventListener("handbridge:update",load)},[]);
 const filtered=useMemo(()=>all.filter(r=>(category==="All"||r.category===category)&&(type==="All"||r.type===type)&&`${r.title} ${r.location} ${r.description} ${r.category}`.toLowerCase().includes(query.toLowerCase())),[all,category,type,query]);
 return <><div className="subpage-top shell"><div className="eyebrow"><MapPin size={15}/> THE COMMUNITY BOARD</div><div className="subpage-heading"><div><h1>Discover where you can <span>make a difference.</span></h1><p>Find meaningful ways to help, or browse services that make life a little easier.</p></div><Link className="pill-button" href="/requests/new"><Plus size={17}/> Post a request</Link></div></div><section className="shell board"><div className="board-toolbar"><label className="search-control"><Search size={19}/><input placeholder="Search requests or locations…" value={query} onChange={e=>setQuery(e.target.value)}/></label><label className="select-control"><Filter size={17}/><select aria-label="Filter by type" value={type} onChange={e=>setType(e.target.value)}><option>All</option><option>Volunteer</option><option>Paid</option></select></label></div><div className="filter-chips">{["All",...categories].map(cat=><button key={cat} type="button" className={category===cat?"active":""} onClick={()=>setCategory(cat)}>{cat}</button>)}</div><div className="results-meta"><span>{filtered.length} {filtered.length===1?"request":"requests"} found</span><span>Discover something meaningful <ArrowRight size={15}/></span></div>{filtered.length>0?<div className="request-grid board-grid">{filtered.map(r=><RequestCard key={r.id} request={r}/>)}</div>:<div className="empty-state"><Search size={32}/><h3>No requests found</h3><p>Try a different search or category.</p><button className="outline-button" onClick={()=>{setQuery("");setCategory("All");setType("All")}}>Clear filters</button></div>}</section></>;
}
