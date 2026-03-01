"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SidebarNavItem,
  sidebarConfig,
  sidebarFooterConfig,
} from "@features/layout/config/sidebar";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { usePermissions } from "@/features/rbac/context/PermissionsProvider";
import { useAuth } from "@/features/auth/context/AuthProvider";

/**
 * Collapsible nav item with smooth animation.
 * Filters children based on user permissions.
 */
const NavItem = ({
  item,
  depth = 0,
  onNavigate,
}: {
  item: SidebarNavItem;
  depth?: number;
  onNavigate?: () => void;
}) => {
  const t = useTranslations();
  const pathname = usePathname();
  const { canRead, isLoading: isLoadingPermissions } = usePermissions();
  const isPathActive = React.useCallback(
    (href?: string) => {
      if (!href) return false;
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname],
  );

  const hasActiveDescendant = React.useMemo(() => {
    const hasActiveInChildren = (children?: SidebarNavItem[]): boolean => {
      if (!children) return false;
      return children.some(
        (child) => isPathActive(child.href) || hasActiveInChildren(child.children),
      );
    };

    return hasActiveInChildren(item.children);
  }, [item.children, isPathActive]);

  const [isExpanded, setIsExpanded] = React.useState(hasActiveDescendant);
  const isActive = isPathActive(item.href);
  const hasActiveChild = hasActiveDescendant;

  const Icon = item.icon;

  // Filter children based on permissions
  const visibleChildren = React.useMemo(() => {
    if (!item.children) return [];
    return item.children.filter((child) => {
      // If no feature is specified, show the item
      if (!child.feature) return true;
      // Check if user has read permission for this feature
      // During loading, show all items to prevent hydration mismatch
      if (isLoadingPermissions) return true;
      return canRead(child.feature);
    });
  }, [item.children, canRead, isLoadingPermissions]);

  React.useEffect(() => {
    if (hasActiveDescendant) {
      setIsExpanded(true);
    }
  }, [hasActiveDescendant]);

  // Don't render if this item requires a permission the user doesn't have
  // During loading, show all items to prevent hydration mismatch
  if (item.feature && !isLoadingPermissions) {
    const hasPermission = canRead(item.feature);
    if (!hasPermission) return null;
  }

  // Don't render parent if no children are visible
  if (item.children && visibleChildren.length === 0 && !isLoadingPermissions) {
    return null;
  }

  const handleClick = () => {
    if (item.children) {
      setIsExpanded(!isExpanded);
    } else if (onNavigate) {
      onNavigate();
    }
  };

  if (item.children) {
    return (
      <div className="space-y-1">
        <button
          onClick={handleClick}
          className={cn(
            "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
            "text-white/80 hover:bg-white/10 hover:text-white",
            (isActive || hasActiveChild) && "bg-white/15 text-white",
          )}
          style={{ paddingLeft: `${12 + depth * 12}px` }}
        >
          <div className="flex items-center gap-3">
            <Icon className="h-4 w-4" />
            <span>{t(item.labelKey)}</span>
          </div>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              !isExpanded && "-rotate-90",
            )}
          />
        </button>
        <div
          className={cn(
            "overflow-hidden transition-all duration-200 ease-in-out",
            isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <div className="space-y-1 pt-1">
            {visibleChildren.map((child) => (
              <NavItem
                key={child.href}
                item={child}
                depth={depth + 1}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      onClick={onNavigate}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        "text-white/80 hover:bg-white/10 hover:text-white",
        isActive && "bg-white/15 text-white",
      )}
      style={{ paddingLeft: `${12 + depth * 12}px` }}
    >
      <Icon className="h-4 w-4" />
      <span>{t(item.labelKey)}</span>
    </Link>
  );
};

/**
 * Sidebar navigation component.
 * Renders the sidebar with logo, navigation items, and system info footer.
 * Uses branding-dark color theme.
 *
 * @param isOpen - Whether the sidebar is open (for mobile)
 * @param onClose - Callback to close the sidebar (for mobile)
 *
 * @example
 * <SidebarNav />
 */
export function SidebarNav({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const t = useTranslations();
  const handleNavigate = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-branding-dark text-white transition-transform duration-300 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo / Brand */}
        <div className="flex h-20 items-center border-b border-white/10 px-4">
          <div className="flex-shrink-0 p-1 bg-white rounded-lg">
            <Image
              src="/unmuh.png"
              alt="Logo"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <div className="ml-3 flex flex-col overflow-hidden">
            <span className="text-sm font-bold leading-tight truncate">
              {t(sidebarFooterConfig.nameKey)}
            </span>
            <SidebarUserRole />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {sidebarConfig.map((item) => (
            <NavItem
              key={item.labelKey}
              item={item}
              onNavigate={handleNavigate}
            />
          ))}
        </nav>

        {/* System Info Footer */}
        <div className="border-t border-white/10 px-6 py-4 pb-8 md:pb-4 text-center">
          <p className="text-xs font-medium text-white/80">
            {t(sidebarFooterConfig.nameKey)}{" "}
            {sidebarFooterConfig.versionKey &&
              t(sidebarFooterConfig.versionKey)}
          </p>
          {sidebarFooterConfig.subtitleKey && (
            <p className="text-xs text-white/50 mt-1">
              {t(sidebarFooterConfig.subtitleKey)}
            </p>
          )}
        </div>
      </aside>
    </>
  );
}

function SidebarUserRole() {
  const { user } = useAuth();

  const displayRole = user?.roleName?.toLowerCase() === "superadmin" 
    ? "superAdmin" 
    : user?.roleName || "-";

  return <span className="text-xs text-white/60">{displayRole}</span>;
}
