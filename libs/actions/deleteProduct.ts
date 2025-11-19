"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "../auth";
import { prisma } from "../prisma";

export const deleteProducts = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) return;

  const id = String(formData.get("id") || "");

  await prisma.product.deleteMany({
    where: {
      id,
      userId: user.id,
    },
  });

  revalidatePath("/inventory");
};
