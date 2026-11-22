import { getDb } from "@/lib/db";

export async function getOrderForConfirmation(id: string) {
  return getDb().order.findUnique({
    where: { id },
    include: {
      items: true,
      payment: true,
    },
  });
}
