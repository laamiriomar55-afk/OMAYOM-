type Props = { id:string; title:string; price:string; country:string; emoji:string };
export default function ProductCard({id,title,price,country,emoji}:Props) {
  return <a className="panel product" href={`/listing/${id}`}><div className="photo">{emoji}</div><h3>{title}</h3><p className="price">{price}</p><p className="muted">{country}</p></a>;
}
