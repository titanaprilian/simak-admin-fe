"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { Search, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { academicTermManagementConfig } from "../config/academicTermManagement";

interface AcademicTermFiltersProps {
  search: string;
  isActive: boolean | undefined;
  onSearchChange: (value: string) => void;
  onIsActiveChange: (value: boolean | undefined) => void;
  onReset: () => void;
}

export function AcademicTermFilters({
  search,
  isActive,
  onSearchChange,
  onIsActiveChange,
  onReset,
}: AcademicTermFiltersProps) {
  const t = useTranslations();

  return (
    <Card>
      <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Filter className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="font-semibold">Filters</h2>
            <p className="text-sm text-muted-foreground">
              {t(academicTermManagementConfig.filterDescriptionKey)}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-[180px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t(
                academicTermManagementConfig.searchPlaceholderKey,
              )}
              className="w-full pl-9"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <Select
            value={isActive === undefined ? "all" : isActive ? "true" : "false"}
            onValueChange={(value) => {
              if (value === "all") {
                onIsActiveChange(undefined);
              } else {
                onIsActiveChange(value === "true");
              }
            }}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder={t(academicTermManagementConfig.table.allStatusKey)} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t(academicTermManagementConfig.table.allStatusKey)}</SelectItem>
              <SelectItem value="true">{t(academicTermManagementConfig.table.isActiveValueKey)}</SelectItem>
              <SelectItem value="false">{t(academicTermManagementConfig.table.isInactiveValueKey)}</SelectItem>
            </SelectContent>
          </Select>

          {(search || isActive !== undefined) && (
            <Button variant="ghost" onClick={onReset} className="shrink-0">
              <X className="mr-1 h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">{t("common.reset")}</span>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
