import { Metadata } from "next";

type Props = { params: Promise<{ productId: string }> };

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { productId } = await params;
  return { title: `Product ${productId}` };
};

export default async function ProductDetails({ params }: Props) {
  const { productId } = await params;
  return (
    <div>
      <h1>
        Product Details for {productId} rendered at{" "}
        {new Date().toLocaleTimeString()}
      </h1>
    </div>
  );
}
