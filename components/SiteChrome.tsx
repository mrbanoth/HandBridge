"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, HeartHandshake, Menu, X, Instagram, Linkedin, Mail, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
const links = [ {href:"/", label:"Home"}, {href:"/how-it-works", label:"How It Works"}, {href:"/requests", label:"Requests"}, {href:"/volunteers", label:"Volunteers"}, {href:"/about", label:"About"} ];
export default function SiteChrome({children}:{children:React.ReactNode}) {
  const path = usePathname();
  const [open,setOpen] = useState(false);
  const [theme,setTheme] = useState<"dark"|"light">("dark");
  useEffect(()=>{
    const saved=window.localStorage.getItem("handbridge-theme");
    const next=saved==="light"?"light":"dark";
    document.documentElement.dataset.theme=next;
    setTheme(next);
  },[]);
  function toggleTheme(){
    const next=theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=next;
    window.localStorage.setItem("handbridge-theme",next);
    setTheme(next);
  }
  const isHome = path === "/";
  return <>
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme==="dark"?"light":"dark"} theme`} title={`Switch to ${theme==="dark"?"light":"dark"} theme`}>
      {theme==="dark"?<Sun size={19}/>:<Moon size={19}/>}<span>{theme==="dark"?"Light":"Dark"}</span>
    </button>
    <header className={`site-header ${isHome ? "site-header-home" : ""}`}>
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="HandBridge home" onClick={()=>setOpen(false)}><span className="brand-icon"><HeartHandshake size={28} strokeWidth={2.4}/></span><span>Hand<span>Bridge</span></span></Link>
        <nav aria-label="Main navigation" className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className={path===link.href ? "active" : ""}>{link.label}</Link>)}
          <Link href="/dashboard" className="mobile-dashboard" onClick={()=>setOpen(false)}>My dashboard</Link>
        </nav>
        <div className="header-actions"><Link className="dashboard-link" href="/dashboard">My dashboard</Link><Link className="pill-button small" href="/requests/new">Get Started <ArrowRight size={16}/></Link></div>
        <button className="menu-button" type="button" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer"><div className="shell footer-inner"><div><Link href="/" className="brand footer-brand"><span className="brand-icon"><HeartHandshake size={24}/></span><span>Hand<span>Bridge</span></span></Link><p>Good things happen when people show up for each other.</p></div><div className="footer-links"><Link href="/requests">Find help</Link><Link href="/requests/new">Request help</Link><Link href="/volunteers">Volunteer</Link><Link href="/about">Our story</Link></div><div className="footer-social"><a aria-label="Email HandBridge" href="mailto:hello@handbridge.example"><Mail size={19}/></a><a aria-label="Instagram placeholder" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={19}/></a><a aria-label="LinkedIn placeholder" href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={19}/></a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} HandBridge. Community-first by design.</span><span>Interactive prototype · demo data</span></div></footer>
  </>;
}
