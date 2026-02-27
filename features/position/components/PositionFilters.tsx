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
import { positionManagementConfig } from "../config/positionManagement";

interface PositionFiltersProps {
  search: string;
  scopeType: string;
  onSearchChange: (value: string) => void;
  onScopeTypeChange: (value: string) => void;
}

export function PositionFilters({
  search,
  scopeType,
  onSearchChange,
  onScopeTypeChange,
}: PositionFiltersProps) {
  const t = useTranslations();

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Filter className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="font-semibold">Filters</h2>
            <p className="text-sm text-muted-foreground">
              {t(positionManagementConfig.filterDescriptionKey)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t(positionManagementConfig.searchPlaceholderKey)}
              className="w-full pl-9"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <Select value={scopeType || "all"} onValueChange={onScopeTypeChange}>
            <SelectTrigger>
              <SelectValue
                placeholder={t("position.filters.scopeTypePlaceholder")}
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {t("position.filters.allScopeTypes")}
              </SelectItem>
              <SelectItem value="FACULTY">
                {t("position.form.scopeType.faculty")}
              </SelectItem>
              <SelectItem value="STUDY_PROGRAM">
                {t("position.form.scopeType.studyProgram")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
