import Link from "next/link";
import SignInCard from "./sign-in";
import { Button } from "@/components/ui/button";
import { ArrowBigLeft } from "lucide-react";

const SignInPage = async () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="grid space-y-3">
        <Link href="../" className="flex items-center">
          <ArrowBigLeft />
          <Button variant={"link"}>Go home</Button>
        </Link>

        <SignInCard />
      </div>
    </div>
  );
};

export default SignInPage;
