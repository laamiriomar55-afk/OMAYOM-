import ProductCard from "@/components/ProductCard";
const products = [
 {id:"1",title:"Classic leather bag",price:"€49.00",country:"France",emoji:"👜"},
 {id:"2",title:"Wireless headphones",price:"€35.00",country:"Germany",emoji:"🎧"},
 {id:"3",title:"Modern desk lamp",price:"€22.00",country:"Tunisia",emoji:"💡"},
 {id:"4",title:"Sports sneakers",price:"€59.00",country:"Italy",emoji:"👟"}
];
export default function Home() {
 return <main className="container"><section className="hero"><p className="muted">ONE WORLD. ONE MARKETPLACE.</p><h1>Buy. Sell. Connect.</h1><p className="muted">Discover products and connect directly with sellers around the world.</p><a className="btn" href="/sell">Start selling</a></section><h2>Explore products</h2><div className="grid">{products.map(p=><ProductCard key={p.id} {...p}/>)}</div></main>;
}
