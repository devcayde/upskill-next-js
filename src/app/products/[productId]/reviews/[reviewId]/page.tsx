import { notFound, redirect } from "next/navigation";

// const getRandomInt = (count: number) => {
//   return Math.floor(Math.random() * count);
// };

export default async function ProductReviewDetails({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  // const random = getRandomInt(2);

  // if (random === 1) {
  //   throw new Error("Error loading review");
  // }
  const { productId, reviewId } = await params;

  if (parseInt(reviewId) > 100) {
    redirect("/products");
  }
  return (
    <div>
      <h1>
        Review {reviewId} for Product {productId}
      </h1>
    </div>
  );
}
