import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User } from "next-auth";
import Link from "next/link";

const UserProfile: React.FC<{ user: User }> = ({ user }) => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
        <CardDescription>{user.name}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="inline-flex items-center gap-2">
          <Avatar>
            <AvatarImage src={(user.image) as string} />
          </Avatar>
          <span className="font-medium text-sm capitalize">{user.email}</span>
        </div>
      </CardContent>

      <CardFooter>
        <div className="flex items-center text-sm">
          <span className="text-muted-foreground">Already have an account</span>
          <Link href="signin">
            <Button variant={"link"} className="hover:cursor-pointer">
              Sign In
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

export default UserProfile;
