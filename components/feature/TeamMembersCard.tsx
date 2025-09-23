import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { MailIcon, PhoneIcon } from "lucide-react";
import { teamMembers } from "@/lib/data";
import Image from "next/image";

export default function TeamMembersCard() {
  return (
    <Card className="shadow-none">
      <CardContent>
        <CardHeader className="px-0 mx-0">
          <CardTitle className="text-2xl mb-4 px-0 mx-0">
            Team Members
          </CardTitle>
        </CardHeader>

        <ul className="space-y-2">
          {teamMembers.map((member, indx) => {
            return (
              <li key={indx} className="flex gap-2 items-center">
                <div className="inline-flex gap-1">
                  {/* Image */}
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={40}
                    height={40}
                    className="rounded-xl size-10"
                  />

                  <div className="grid space-y-1">
                    {/* name */}
                    <p className="text-lg font-medium">{member.name}</p>
                    {/* position */}
                    <p className="text-sm text-muted-foreground">
                      {member.position}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 justify-end gap-1">
                  <Link href="#">
                    <Button variant="outline" className="aspect-square h-8">
                      <MailIcon />
                    </Button>
                  </Link>
                  <Link href="#">
                    <Button variant="outline" className="aspect-square h-8">
                      <PhoneIcon />
                    </Button>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
