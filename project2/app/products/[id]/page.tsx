import next from "next";

type Product = {
    id : number;
    title: string;
    description:string;
    price : number;
}
export async function generateStaticParams(){
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    
    return products.map((product:Product) => {
        return ({id: (product.id).toString()})
    })

}

export const dynamic = "force-dynamic";

export default async function Product({params}: {params: Promise<{id:string}>}) {
  const { id } = await params;
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, { cache: "no-store" });
  const product = await res.json();

  console.log("Fetched fresh product at", new Date().toISOString());

  return (
    <>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
    </>
  );
}
