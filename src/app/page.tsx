import { auth0 } from "@/lib/auth0";
import LogoutButton from "@/components/LogoutButton";
import { redirect } from "next/navigation";
import AvatarPicker from "@/components/AvatarPicker";

export default async function Home() {
  const session = await auth0.getSession();
  const user = session?.user;

  if (!user) {
    redirect("/login");
  }
  return (
    <>
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold text-center p-4 mt-4">
          LET'S GET TO KNOW YOU BETTER
        </h1>
        {/* Personalisation */}
        <div className="text-start">
          {/* set Username */}
          <form className="w-[340px] my-10 space-y-6 ">
            {/* Username */}
            <div className="flex flex-col">
              <label htmlFor="username" className="text-sm font-medium">
                Username (required)
              </label>

              <p className="text-[10px] text-neutral-600 mb-2">
                This will be your unique username and will help your friends
                find you
              </p>

              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your unique username here..."
                className="w-full border-b border-neutral-400 text-primary focus:outline-none py-2 text-sm placeholder:text-neutral-400"
              />
            </div>
          </form>

          {/* Pick avatar */}
          <div className="">
            <p className="text-sm">Let's pick your avatar</p>
            <AvatarPicker />
          </div>
        </div>
        <LogoutButton />
      </div>
    </>
  );
}
