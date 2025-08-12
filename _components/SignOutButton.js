import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import { signOutAction } from "../_lib/actions";

function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button className="flex items-center gap-2 text-lg text-gray-600 hover:text-red-600">
        <ArrowRightOnRectangleIcon className="w-6 h-6" />
        <span className="hidden sm:block">Sign out</span>
      </button>
    </form>
  );
}
export default SignOutButton;
