"use client";

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { cn } from "@/lib/utils";

export type ManagementTab = "plain" | "lecturer" | "student";

export interface ManagementTabsProps {
  activeTab: ManagementTab;
  onTabChange: (tab: ManagementTab) => void;
}

export function ManagementTabs({ activeTab, onTabChange }: ManagementTabsProps) {
  const t = useTranslations();

  return (
    <div className="inline-flex rounded-lg border bg-muted/40 p-1">
      <Button
        type="button"
        size="sm"
        onClick={() => onTabChange("student")}
        className={cn(
          "h-8 rounded-md px-3",
          activeTab === "student"
            ? "bg-branding-dark text-white hover:bg-branding-dark/90"
            : "bg-transparent text-foreground hover:bg-muted",
        )}
      >
        {t("user.tabs.student")}
      </Button>
      <Button
        type="button"
        size="sm"
        onClick={() => onTabChange("lecturer")}
        className={cn(
          "h-8 rounded-md px-3",
          activeTab === "lecturer"
            ? "bg-branding-dark text-white hover:bg-branding-dark/90"
            : "bg-transparent text-foreground hover:bg-muted",
        )}
      >
        {t("user.tabs.lecturer")}
      </Button>
      <Button
        type="button"
        size="sm"
        onClick={() => onTabChange("plain")}
        className={cn(
          "h-8 rounded-md px-3",
          activeTab === "plain"
            ? "bg-branding-dark text-white hover:bg-branding-dark/90"
            : "bg-transparent text-foreground hover:bg-muted",
        )}
      >
        {t("user.tabs.plain")}
      </Button>
    </div>
  );
}

export function resolveTab(value: string | null): ManagementTab {
  if (value === "plain") return "plain";
  if (value === "lecturer") return "lecturer";
  if (value === "student") return "student";
  return "student";
}

export const TAB_QUERY_KEY = "tab";
