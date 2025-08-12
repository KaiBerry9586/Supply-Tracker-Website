import MainNav from "./MainNav";

function Sidebar() {
  return (
    <aside className="w-64 bg-primary text-black grid-rows-1 flex flex-col gap-12 h-full border-2 border-gray-300">
      <MainNav />
    </aside>
  );
}

export default Sidebar;
