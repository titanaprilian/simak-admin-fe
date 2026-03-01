"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import { Search, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { academicClassManagementConfig } from "../config/academicClassManagement";
import type { StudyProgramOption } from "../types/academicClass";

interface AcademicClassFiltersProps {
  search: string;
  studyProgramId: string;
  yearSearch: string;
  studyPrograms: StudyProgramOption[] | undefined;
  isLoadingStudyPrograms: boolean;
  onSearchChange: (value: string) => void;
  onStudyProgramChange: (value: string) => void;
  onYearSearchChange: (value: string) => void;
}

export function AcademicClassFilters({
  search,
  studyProgramId,
  yearSearch,
  studyPrograms,
  isLoadingStudyPrograms,
  onSearchChange,
  onStudyProgramChange,
  onYearSearchChange,
}: AcademicClassFiltersProps) {
  const t = useTranslations();
  const currentStudyProgram = studyPrograms?.find(
    (sp) => sp.id === studyProgramId,
  );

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
              {t(academicClassManagementConfig.filterDescriptionKey)}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-[180px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t(
                academicClassManagementConfig.searchPlaceholderKey,
              )}
              className="w-full pl-9"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="relative w-full sm:w-[120px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t(academicClassManagementConfig.yearPlaceholderKey)}
              className="w-full pl-9"
              value={yearSearch}
              onChange={(e) => onYearSearchChange(e.target.value)}
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full sm:w-[200px]"
                disabled={isLoadingStudyPrograms}
              >
                {isLoadingStudyPrograms
                  ? t("common.loading")
                  : currentStudyProgram?.name || t("common.allStudyPrograms")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onStudyProgramChange("")}>
                {t("common.all")}
              </DropdownMenuItem>
              {studyPrograms?.map((sp) => (
                <DropdownMenuItem
                  key={sp.id}
                  onClick={() => onStudyProgramChange(sp.id)}
                >
                  {sp.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
