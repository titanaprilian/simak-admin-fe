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
import { studyProgramManagementConfig } from "../config/studyProgramManagement";
import { FacultyOption } from "../types";

interface StudyProgramFiltersProps {
  search: string;
  facultyId: string;
  facultyOptions?: FacultyOption[];
  isLoadingFaculties?: boolean;
  onSearchChange: (value: string) => void;
  onFacultyChange: (value: string) => void;
}

export function StudyProgramFilters({
  search,
  facultyId,
  facultyOptions = [],
  isLoadingFaculties,
  onSearchChange,
  onFacultyChange,
}: StudyProgramFiltersProps) {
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
              {t(studyProgramManagementConfig.filterDescriptionKey)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t(studyProgramManagementConfig.searchPlaceholderKey)}
              className="w-full pl-9"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <Select
            value={facultyId || "all"}
            onValueChange={onFacultyChange}
            disabled={isLoadingFaculties}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("studyProgram.filters.facultyPlaceholder")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("studyProgram.filters.allFaculties")}</SelectItem>
              {facultyOptions.map((faculty) => (
                <SelectItem key={faculty.id} value={faculty.id}>
                  {faculty.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
