import SignInButton from "../_components/SignInButton";

export default function Page() {
  return (
    <div className="flex flex-col gap-10 mt-10 items-center text-black">
      <h2 className="text-3xl font-semibold ">
        Sign in to access the websites full functionality
      </h2>
      <SignInButton />
    </div>
  );
}
