import Link from "next/link";
import {
  HiOutlineClipboardDocumentList,
  HiOutlineCog8Tooth,
  HiOutlineHome,
} from "react-icons/hi2";
import AuthButtons from "./AuthButtons";

function MainNav() {
  return (
    <nav className="bg-white shadow-md w-full">
      <div className="container mx-auto px-6 py-4 flex items-start justify-between">
        <div className="flex items-start gap-8">
          <h1 className="text-2xl font-bold text-blue-600">Supply Tracker</h1>
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href="/"
                className="flex items-center gap-2 text-lg text-gray-700 hover:text-blue-500"
              >
                <HiOutlineHome className="w-6 h-6 " />
                <span className="hidden sm:block">Dashboard</span>
              </Link>
            </li>
            <li>
              <Link
                href="/supplies"
                className="flex items-center gap-2 text-lg text-gray-700 hover:text-blue-500"
              >
                <HiOutlineClipboardDocumentList className="w-6 h-6" />
                <span className="hidden sm:block">Supplies</span>
              </Link>
            </li>
            <li>
              <Link
                href="/settings"
                className="flex items-center gap-2 text-lg text-gray-700 hover:text-blue-500"
              >
                <HiOutlineCog8Tooth className="w-6 h-6" />
                <span className="hidden sm:block">Settings</span>
              </Link>
            </li>
            <li>
              <AuthButtons />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default MainNav;
