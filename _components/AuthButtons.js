import { auth } from "../_lib/auth";
import SignOutButton from "./SignOutButton";

export default async function AuthButtons() {
  const session = await auth();

  return session?.user?.image ? <SignOutButton /> : null;
}
