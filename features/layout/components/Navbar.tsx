"use client";

import Link from "next/link";
import { Menu, LogOut, User } from "lucide-react";
import { useAuth } from "@features/auth/context/AuthProvider";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { useTranslations } from "@/lib/i18n/useTranslation";

function getDisplayName(name?: string, roleName?: string): string {
  if (name) return name;
  if (roleName?.toLowerCase() === "superadmin") return "superAdmin";
  return "User";
}

function getDisplayInitial(name?: string, roleName?: string): string {
  if (name) return name.charAt(0).toUpperCase();
  if (roleName?.toLowerCase() === "superadmin") return "S";
  return "U";
}

/**
 * Navbar component for authenticated pages.
 * Displays page title (optional), hamburger menu (mobile), and user profile dropdown.
 *
 * @param title - Optional page title to display in the navbar
 * @param onMenuClick - Callback for hamburger menu button (mobile)
 *
 * @example
 * <Navbar title="Dashboard" onMenuClick={() => {}} />
 *
 * @example
 * // Without title
 * <Navbar onMenuClick={() => {}} />
 */
export function Navbar({
  title,
  onMenuClick,
}: {
  title?: string;
  onMenuClick?: () => void;
}) {
  const { user, logout } = useAuth();
  const t = useTranslations();

  const displayName = getDisplayName(user?.name, user?.roleName);
  const displayInitial = getDisplayInitial(user?.name, user?.roleName);

  return (
    <header className="sticky top-0 z-30 flex min-h-20 w-full items-center justify-between border-b bg-background px-6 py-2">
      {/* Left side: Menu button (mobile) + Page title */}
      <div className="flex items-center gap-4">
        {/* Hamburger menu button - only visible on mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Page Title */}
        {title && <h1 className="text-xl font-semibold">{title}</h1>}
      </div>

      {/* User Profile Dropdown */}
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeSwitcher />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-2">
              <Avatar>
                <AvatarFallback className="bg-branding-dark text-white">
                  {displayInitial}
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left md:block">
                <p className="text-sm font-medium">{displayName}</p>
                <p className="text-xs text-muted-foreground">
                  {user?.email || ""}
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                {t("navigation.profile")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => logout()}
              className="text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              {t("navigation.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
