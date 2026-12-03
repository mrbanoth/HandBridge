"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, HandHeart, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
export default function Hero(){
 const art = useRef<HTMLDivElement>(null);
 const [loaded,setLoaded]=useState(false);
 function move(e:React.MouseEvent<HTMLDivElement>){
   if(!art.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
   const r=e.currentTarget.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5; const y=(e.clientY-r.top)/r.height-.5;
   art.current.style.setProperty("--hero-x",`${(x*8).toFixed(2)}px`);
   art.current.style.setProperty("--hero-y",`${(y*6).toFixed(2)}px`);
 }
 function reset(){art.current?.style.setProperty("--hero-x","0px");art.current?.style.setProperty("--hero-y","0px");}
 return <section className="hero" aria-label="Welcome to HandBridge" onMouseMove={move} onMouseLeave={reset}>
  <div className="hero-art" ref={art}>
    <Image className={`hero-reference ${loaded?"loaded":""}`} src="/handbridge-hero.webp" alt="HandBridge 3D world with two friendly characters reaching forward, floating support cards and a glowing connected community globe" width={1671} height={941} priority sizes="100vw" onLoad={()=>setLoaded(true)}/>
    <div className="hero-light" aria-hidden="true"/><div className="hero-sparks" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
  </div>
  <div className="hero-clickmap" aria-label="Quick links matching the original design">
    <Link className="clickzone clickzone-logo" href="/" aria-label="HandBridge home"/>
    <Link className="clickzone clickzone-how" href="/how-it-works" aria-label="How it works"/>
    <Link className="clickzone clickzone-requests" href="/requests" aria-label="Browse requests"/>
    <Link className="clickzone clickzone-volunteers" href="/volunteers" aria-label="Discover volunteers"/>
    <Link className="clickzone clickzone-about" href="/about" aria-label="About HandBridge"/>
    <Link className="clickzone clickzone-start" href="/requests/new" aria-label="Get started"/>
    <Link className="clickzone clickzone-request" href="/requests/new" aria-label="Request help"/>
    <Link className="clickzone clickzone-volunteer" href="/volunteers" aria-label="Volunteer now"/>
  </div>
  <div className="hero-mobile">
    <div className="mobile-art"><Image src="/handbridge-hero.webp" width={1671} height={941} alt="Two friendly people reaching toward you in a glowing 3D community world" priority/></div>
    <div className="mobile-hero-content"><div className="eyebrow"><Sparkles size={15}/> EVERY CONNECTION COUNTS</div><h1>Good things happen when we <em>lend a hand.</em></h1><p>Ask for help. Share what you know. Find your people, right where you live.</p><div className="hero-mobile-actions"><Link href="/requests/new" className="pill-button">Request Help <ArrowRight size={18}/></Link><Link href="/volunteers" className="outline-button"><Heart size={18}/> Volunteer Now</Link></div><div className="mobile-trust"><HandHeart size={19}/> A community built on kindness and trust</div></div>
  </div>
 </section>;
}
