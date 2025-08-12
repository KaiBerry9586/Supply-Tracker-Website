import { getSession } from "next-auth/react";

export async function getUserId() {
  const session = await getSession();
  if (!session || !session.user || !session.user.userId) {
    throw new Error("No user session found");
  }
  return session.user.userId;
}
