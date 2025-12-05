import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
import LoginButton from "@/components/LoginButton";

const Login = async () => {
  const session = await auth0.getSession();
  const user = session?.user;

  if (user) {
    redirect("/");
  }

  return (
    <div className="flex flex-col justify-evenly items-center h-full">
      <h1 className="text-xl md:text-3xl lg:text-4xl xl:text-4xl font-bold text-center">
        Making Game Nights Simple Again
      </h1>
      <img
        src="/logo.png"
        alt="Logo image"
        className="w-[289px] md:w-[400px] lg:w-[595px]"
      />
      <LoginButton />
    </div>
  );
};

export default Login;
