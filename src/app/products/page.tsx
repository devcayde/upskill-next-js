import Link from "next/link";

export default function Products() {
  const productId = 100;
  return (
    <>
      <Link href="/">Home</Link>
      <h2>Products List</h2>
      <h2>
        <Link href="/products/1">Products 1</Link>
      </h2>
      <h2>
        <Link href="/products/2" replace>
          Products 2
        </Link>
      </h2>
      <h2>
        <Link href={`/products/${productId}`}>Products {productId}</Link>
      </h2>
    </>
  );
}
