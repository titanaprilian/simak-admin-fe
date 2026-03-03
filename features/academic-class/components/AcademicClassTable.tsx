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
import { academicClassManagementConfig } from "../config/academicClassManagement";
import type { AcademicClass } from "../types/academicClass";

export interface AcademicClassTableProps {
  data: AcademicClass[];
  isLoading: boolean;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onView: (academicClass: AcademicClass) => void;
  onEdit: (academicClass: AcademicClass) => void;
  onDelete: (academicClass: AcademicClass) => void;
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
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[100px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[80px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[150px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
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

export function AcademicClassTable({
  data,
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
}: AcademicClassTableProps) {
  const t = useTranslations();
  const [viewingId, setViewingId] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const tableConfig = academicClassManagementConfig.table;

  const canView = permissions?.canRead ?? true;
  const canEdit = permissions?.canUpdate ?? true;
  const canDelete = permissions?.canDelete ?? true;
  const showActions = canView || canEdit || canDelete;
  const noResultsColSpan = showActions ? 8 : 7;

  const handleView = async (academicClass: AcademicClass) => {
    setViewingId(academicClass.id);
    setTimeout(async () => {
      await onView(academicClass);
      setViewingId(null);
    }, 0);
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div
          ref={tableRef}
          className="relative hidden w-full overflow-auto md:block"
        >
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] px-4 py-3">
                  {t(tableConfig.noKey)}
                </TableHead>
                <TableHead className="min-w-[150px] px-4 py-3">
                  {t(tableConfig.nameKey)}
                </TableHead>
                <TableHead className="min-w-[180px] px-4 py-3">
                  {t(tableConfig.studyProgramKey)}
                </TableHead>
                <TableHead className="min-w-[130px] px-4 py-3">
                  {t(tableConfig.enrollmentYearKey)}
                </TableHead>
                <TableHead className="min-w-[100px] px-4 py-3">
                  {t(tableConfig.capacityKey)}
                </TableHead>
                <TableHead className="min-w-[180px] px-4 py-3">
                  {t(tableConfig.advisorLecturerKey)}
                </TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">
                  {t(tableConfig.createdAtKey)}
                </TableHead>
                {showActions && (
                  <TableHead className="w-[100px] px-4 py-3">
                    {t(tableConfig.actionsKey)}
                  </TableHead>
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
                    {t(tableConfig.noResultsKey)}
                  </TableCell>
                </TableRow>
              ) : (
                data.map((academicClass, index) => (
                  <TableRow key={academicClass.id}>
                    <TableCell className="px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-branding-dark text-xs text-white">
                        {(page - 1) * limit + index + 1}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 font-medium">
                      {academicClass.name}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {academicClass.studyProgram?.name || "-"}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      {academicClass.enrollmentYear}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      {academicClass.capacity}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {academicClass.advisorLecturer?.name || "-"}
                    </TableCell>
                    <TableCell
                      suppressHydrationWarning
                      className="px-4 py-3 text-muted-foreground"
                    >
                      {academicClass.createdAt
                        ? new Date(academicClass.createdAt).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    {showActions && (
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {canView && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-branding-dark hover:bg-branding-dark/90"
                              onClick={() => handleView(academicClass)}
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
                              onClick={() => onEdit(academicClass)}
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
                              onClick={() => onDelete(academicClass)}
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
            <div className="py-8 text-center text-muted-foreground">
              {t(tableConfig.noResultsKey)}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {data.map((academicClass) => (
                <Card key={academicClass.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-medium">{academicClass.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {t(tableConfig.studyProgramKey)}:{" "}
                          {academicClass.studyProgram?.name || "-"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t(tableConfig.enrollmentYearKey)}:{" "}
                          {academicClass.enrollmentYear}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t(tableConfig.capacityKey)}: {academicClass.capacity}
                        </p>
                      </div>
                      {showActions && (
                        <div className="flex gap-1">
                          {canView && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleView(academicClass)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          )}
                          {canEdit && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => onEdit(academicClass)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                          )}
                          {canDelete && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => onDelete(academicClass)}
                            >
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
          showingText={t(academicClassManagementConfig.pagination.showingKey)}
          rowsText={t(academicClassManagementConfig.pagination.rowsKey)}
          scrollRef={tableRef}
        />
      </CardContent>
    </Card>
  );
}
