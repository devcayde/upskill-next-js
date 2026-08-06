import prisma from "./lib/prisma";

export async function getProducts() {
  return prisma.product.findMany();
}

export async function getProduct(id: number) {
  return prisma.product.findUnique({
    where: { id: id },
  });
}

export async function addProduct(
  title: string,
  price: number,
  description: string,
) {
  return prisma.product.create({
    data: { title, price, description },
  });
}

export async function updateProduct(
  id: number,
  title: string,
  price: number,
  description: string,
) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.update({
    where: { id },
    data: { title, price, description },
  });
}

export async function deleteProduct(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return prisma.product.delete({
    where: { id },
  });
}
