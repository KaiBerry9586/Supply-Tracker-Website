import MainNav from "./MainNav";

function Header() {
  return (
    <header className="border-b border-primary-900 px-8 py-5 bg-gray-200 text-black">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <MainNav />
      </div>
    </header>
  );
}

export default Header;
