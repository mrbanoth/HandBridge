import Link from "next/link";
import { ArrowUpRight, MapPin, Heart, BadgeCheck, Laptop, BookOpen, Leaf, Wrench, ShoppingBag, CarFront, HandHeart } from "lucide-react";
import { HelpRequest, currency } from "@/lib/data";
const palette:Record<string,string> = {Technology:"lavender",Education:"peach",Community:"mint","Home & Repairs":"blue",Transport:"peach","Daily Needs":"mint",Other:"lavender"};
function CategoryIcon({category}:{category:string}){
 const icons:Record<string,typeof Heart>={Technology:Laptop,Education:BookOpen,Community:Leaf,"Home & Repairs":Wrench,Transport:CarFront,"Daily Needs":ShoppingBag,Other:HandHeart};
 const Icon=icons[category]||HandHeart;return <Icon size={22} strokeWidth={1.8}/>;
}
export default function RequestCard({request}:{request:HelpRequest}){
 return <Link href={`/requests/${encodeURIComponent(request.id)}`} className="request-card"><div className="request-card-top"><span className={`category-icon ${palette[request.category]||"lavender"}`}><CategoryIcon category={request.category}/></span><span className={`type-chip ${request.type==="Paid"?"paid":"volunteer"}`}>{request.type === "Volunteer" ? <Heart size={13}/> : null}{request.type === "Paid" ? currency(request.budget||0) : "Volunteer"}</span></div><span className="card-category">{request.category}</span><h3>{request.title}</h3><p>{request.description}</p><div className="request-card-bottom"><span><MapPin size={15}/>{request.location}</span><ArrowUpRight size={20}/></div><div className="request-card-footer"><BadgeCheck size={14}/> Posted by {request.postedBy}<span>·</span>{request.status}</div></Link>;
}
