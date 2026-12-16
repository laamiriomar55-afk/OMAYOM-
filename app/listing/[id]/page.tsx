export default async function ListingPage({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 return <main className="container" style={{padding:"40px 0"}}><div className="panel"><p className="muted">Sample listing #{id}</p><h1>Product details</h1><p>This is a demo listing page. Connect Supabase data to display real products.</p><a className="btn" href="/messages">Contact seller</a></div></main>;
}
