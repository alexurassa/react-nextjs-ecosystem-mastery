import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SiGithub, SiGoogle } from "@icons-pack/react-simple-icons";
import { signIn } from "@/auth";

const SignInCard: React.FC = () => {
  const signinWithGoogle = async () => {
    "use server";
    await signIn("google");
  };
  const signinWithGitHub = async () => {
    "use server";
    await signIn("github");
  };

  return (
    <Card className="w-full min-w-xs sm:max-w-md">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Unlock your account to continue</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 justify-center">
        <Button
          type="button"
          onClick={signinWithGitHub}
          className="rounded-full w-full"
        >
          <SiGithub />
          Sign In with GitHub
        </Button>
        <Button
          type="button"
          onClick={signinWithGoogle}
          variant={"outline"}
          className="rounded-full w-full"
        >
          <SiGoogle color="var(--color-rose-500)" />
          Sign In with Google
        </Button>
      </CardContent>
    </Card>
  );
};

export default SignInCard;
