"use client";

import { removeProduct } from "@/actions/products";
import Form from "next/form";
import Link from "next/link";
import { useOptimistic } from "react";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string | null;
};

export default function ProductDetail({ products }: { products: Product[] }) {
  const [optismiticProducts, setOptimisticProducts] = useOptimistic(
    products,
    (currentProducts, productId) => {
      return currentProducts.filter((product) => product.id !== productId);
    },
  );

  const removeProductById = async (productId: number) => {
    setOptimisticProducts(productId);
    await removeProduct(productId);
  };

  return (
    <ul className="space-y-4 p-4">
      {optismiticProducts.map((product) => (
        <li
          key={product.id}
          className="p-4 bg-white shadow-md rounded-lg text-gray-700"
        >
          <h2 className="text-xl font-semibold">
            <Link href={`/products-db/${product.id}`}>{product.title}</Link>
          </h2>
          <p>{product.description}</p>
          <p className="text-lg font-medium">{product.price}</p>
          <Form action={removeProductById.bind(null, product.id)}>
            <button type="submit" className="bg-red-500 text-black">
              Delete
            </button>
          </Form>
        </li>
      ))}
    </ul>
  );
}
