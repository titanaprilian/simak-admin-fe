"use client";

import { useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TablePagination } from "@/components/ui/table-pagination";
import { Lecturer, StudyProgramOption } from "../types";
import { lecturerManagementConfig } from "../config/lecturerManagement";

export interface LecturersTableProps {
  data: Lecturer[];
  studyProgramOptions?: StudyProgramOption[];
  isLoading: boolean;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onView: (lecturer: Lecturer) => void;
  onEdit: (lecturer: Lecturer) => void;
  onDelete: (lecturer: Lecturer) => void;
  permissions?: {
    canCreate?: boolean;
    canRead?: boolean;
    canUpdate?: boolean;
    canDelete?: boolean;
  };
}

const TableSkeleton = () => (
  <>
    {[...Array(5)].map((_, i) => (
      <TableRow key={i}>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-7 w-7 rounded-full" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[180px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[120px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[120px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[160px]" />
        </TableCell>
        <TableCell className="hidden md:table-cell px-4 py-3">
          <Skeleton className="h-4 w-[100px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <div className="flex gap-1">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </TableCell>
      </TableRow>
    ))}
  </>
);

export function LecturersTable({
  data,
  studyProgramOptions = [],
  isLoading,
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  onView,
  onEdit,
  onDelete,
  permissions,
}: LecturersTableProps) {
  const t = useTranslations();
  const [viewingId, setViewingId] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const tableConfig = lecturerManagementConfig.table;

  const canView = permissions?.canRead ?? true;
  const canEdit = permissions?.canUpdate ?? true;
  const canDelete = permissions?.canDelete ?? true;
  const showActions = canView || canEdit || canDelete;
  const noResultsColSpan = showActions ? 7 : 6;

  const getStudyProgramName = (studyProgramId: string) =>
    studyProgramOptions.find((s) => s.id === studyProgramId)?.name || "-";

  const getGenderLabel = (gender: string) =>
    gender === "MALE"
      ? t("lecturer.form.gender.male")
      : t("lecturer.form.gender.female");

  const handleView = async (lecturer: Lecturer) => {
    setViewingId(lecturer.id);
    setTimeout(async () => {
      await onView(lecturer);
      setViewingId(null);
    }, 0);
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div ref={tableRef} className="relative hidden w-full overflow-auto md:block">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] px-4 py-3">{t(tableConfig.no)}</TableHead>
                <TableHead className="min-w-[200px] px-4 py-3">{t(tableConfig.fullName)}</TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">{t(tableConfig.gender)}</TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">{t(tableConfig.nidn)}</TableHead>
                <TableHead className="min-w-[180px] px-4 py-3">{t(tableConfig.studyProgram)}</TableHead>
                <TableHead className="hidden min-w-[120px] px-4 py-3 md:table-cell">
                  {t(tableConfig.createdAt)}
                </TableHead>
                {showActions && (
                  <TableHead className="w-[100px] px-4 py-3">{t(tableConfig.actions)}</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableSkeleton />
              ) : data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={noResultsColSpan}
                    className="h-24 text-center text-muted-foreground"
                  >
                    {t(tableConfig.noResults)}
                  </TableCell>
                </TableRow>
              ) : (
                data.map((lecturer, index) => (
                  <TableRow key={lecturer.id}>
                    <TableCell className="px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-branding-dark text-xs text-white">
                        {(page - 1) * limit + index + 1}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 font-medium">{lecturer.fullName}</TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {getGenderLabel(lecturer.gender)}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {lecturer.nidn || "-"}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {getStudyProgramName(lecturer.studyProgramId)}
                    </TableCell>
                    <TableCell className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      {new Date(lecturer.createdAt).toLocaleDateString()}
                    </TableCell>
                    {showActions && (
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {canView && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-branding-dark hover:bg-branding-dark/90"
                              onClick={() => handleView(lecturer)}
                              disabled={viewingId !== null}
                            >
                              <Eye className="h-4 w-4 text-white" />
                            </Button>
                          )}
                          {canEdit && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-orange-500 hover:bg-orange-600"
                              onClick={() => onEdit(lecturer)}
                              disabled={viewingId !== null}
                            >
                              <Pencil className="h-4 w-4 text-white" />
                            </Button>
                          )}
                          {canDelete && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-destructive hover:bg-destructive/90"
                              onClick={() => onDelete(lecturer)}
                              disabled={viewingId !== null}
                            >
                              <Trash2 className="h-4 w-4 text-white" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="p-4 md:hidden" ref={tableRef}>
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <Skeleton className="mb-2 h-4 w-[160px]" />
                    <Skeleton className="mb-2 h-4 w-[120px]" />
                    <Skeleton className="h-4 w-[160px]" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : data.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">{t(tableConfig.noResults)}</div>
          ) : (
            <div className="flex flex-col gap-4">
              {data.map((lecturer) => (
                <Card key={lecturer.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-medium">{lecturer.fullName}</p>
                        <p className="text-sm text-muted-foreground">
                          {t(tableConfig.nidn)}: {lecturer.nidn || "-"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t(tableConfig.studyProgram)}: {getStudyProgramName(lecturer.studyProgramId)}
                        </p>
                      </div>
                      {showActions && (
                        <div className="flex gap-1">
                          {canView && (
                            <Button variant="ghost" size="icon" onClick={() => handleView(lecturer)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          )}
                          {canEdit && (
                            <Button variant="ghost" size="icon" onClick={() => onEdit(lecturer)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          )}
                          {canDelete && (
                            <Button variant="ghost" size="icon" onClick={() => onDelete(lecturer)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <TablePagination
          page={page}
          limit={limit}
          total={total}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
          showingText={t(lecturerManagementConfig.pagination.showingKey)}
          rowsText={t(lecturerManagementConfig.pagination.rowsKey)}
          scrollRef={tableRef}
        />
      </CardContent>
    </Card>
  );
}
