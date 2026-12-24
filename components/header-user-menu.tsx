"use client";

import { useTransition } from "react";
import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";

import { logout } from "@/modules/auth/actions/auth";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type HeaderUserMenuProps = {
  image?: string | null;
  name?: string | null;
  email?: string | null;
};

export function HeaderUserMenu({ image, name, email }: HeaderUserMenuProps) {
  const [isLoggingOut, startTransition] = useTransition();
  const accountLabel = name ?? email ?? "your account";
  const fallbackInitial =
    name?.trim().charAt(0).toUpperCase() ||
    email?.trim().charAt(0).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Open account menu for ${accountLabel}`}
        className="inline-flex rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Avatar>
          {image ? <AvatarImage src={image} alt={accountLabel} /> : null}
          <AvatarFallback>
            {fallbackInitial || <UserRound className="size-4" aria-hidden="true" />}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block">{name ?? "Account"}</span>
            {email ? (
              <span className="block font-normal text-muted-foreground">
                {email}
              </span>
            ) : null}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/profile" />}>
          <UserRound aria-hidden="true" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={isLoggingOut}
          onClick={() => startTransition(() => logout())}
        >
          <LogOut aria-hidden="true" />
          {isLoggingOut ? "Logging out..." : "Log out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
