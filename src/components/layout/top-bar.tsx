import Link from "next/link";
import React from "react";
import { Icons } from "../icons";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 w-ful border bg-white">
      <div className="container mx-auto flex h-12 lg:h-16 items-center justify-between">
        <div className="flex items-center gap-7">
          <Icons.hamburger />

          <Link href="/" className="flex items-end gap-1">
            <Icons.logo className="h-5 lg:h-8 w-auto" aria-hidden="true" />
            <span className="font-timmana text-[#437D8E] font-extrabold italic text-lg">
              FinTrack
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-2 lg:space-x-7">
          <Icons.search />
          <Icons.apps />
          <Avatar className="size-10">
            <AvatarImage src="/images/profile.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </nav>
      </div>
    </header>
  );
}
