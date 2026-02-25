"use client";

import { useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import { ArrowDown, ArrowUp, ArrowUpDown, Eye, Pencil, Trash2 } from "lucide-react";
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
import { FacultyOption, StudyProgram } from "../types";
import { studyProgramManagementConfig } from "../config/studyProgramManagement";

export interface StudyProgramsTableProps {
  data: StudyProgram[];
  facultyOptions?: FacultyOption[];
  isLoading: boolean;
  page: number;
  limit: number;
  total: number;
  sortBy: string;
  sortOrder: "asc" | "desc";
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onSortChange: (field: "code" | "name" | "createdAt") => void;
  onView: (studyProgram: StudyProgram) => void;
  onEdit: (studyProgram: StudyProgram) => void;
  onDelete: (studyProgram: StudyProgram) => void;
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
          <Skeleton className="h-4 w-[90px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[180px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[140px]" />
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

export function StudyProgramsTable({
  data,
  facultyOptions = [],
  isLoading,
  page,
  limit,
  total,
  sortBy,
  sortOrder,
  onPageChange,
  onLimitChange,
  onSortChange,
  onView,
  onEdit,
  onDelete,
  permissions,
}: StudyProgramsTableProps) {
  const t = useTranslations();
  const [viewingId, setViewingId] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const tableConfig = studyProgramManagementConfig.table;

  const canView = permissions?.canRead ?? true;
  const canEdit = permissions?.canUpdate ?? true;
  const canDelete = permissions?.canDelete ?? true;
  const showActions = canView || canEdit || canDelete;
  const noResultsColSpan = showActions ? 6 : 5;

  const getFacultyName = (facultyId: string) =>
    facultyOptions.find((f) => f.id === facultyId)?.name || "-";

  const renderSortIcon = (field: "code" | "name" | "createdAt") => {
    if (sortBy !== field) {
      return <ArrowUpDown className="h-4 w-4 text-muted-foreground" />;
    }
    return sortOrder === "asc" ? (
      <ArrowUp className="h-4 w-4 text-foreground" />
    ) : (
      <ArrowDown className="h-4 w-4 text-foreground" />
    );
  };

  const handleView = async (studyProgram: StudyProgram) => {
    setViewingId(studyProgram.id);
    setTimeout(async () => {
      await onView(studyProgram);
      setViewingId(null);
    }, 0);
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div ref={tableRef} className="hidden md:block relative w-full overflow-auto">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] px-4 py-3">{t(tableConfig.no)}</TableHead>
                <TableHead className="min-w-[100px] px-4 py-3">
                  <button
                    type="button"
                    className="flex items-center gap-1"
                    onClick={() => onSortChange("code")}
                  >
                    <span>{t(tableConfig.code)}</span>
                    {renderSortIcon("code")}
                  </button>
                </TableHead>
                <TableHead className="min-w-[180px] px-4 py-3">
                  <button
                    type="button"
                    className="flex items-center gap-1"
                    onClick={() => onSortChange("name")}
                  >
                    <span>{t(tableConfig.name)}</span>
                    {renderSortIcon("name")}
                  </button>
                </TableHead>
                <TableHead className="min-w-[160px] px-4 py-3">{t(tableConfig.faculty)}</TableHead>
                <TableHead className="hidden md:table-cell min-w-[120px] px-4 py-3">
                  <button
                    type="button"
                    className="flex items-center gap-1"
                    onClick={() => onSortChange("createdAt")}
                  >
                    <span>{t(tableConfig.createdAt)}</span>
                    {renderSortIcon("createdAt")}
                  </button>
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
                  <TableCell colSpan={noResultsColSpan} className="h-24 text-center text-muted-foreground">
                    {t(tableConfig.noResults)}
                  </TableCell>
                </TableRow>
              ) : (
                data.map((studyProgram, index) => (
                  <TableRow key={studyProgram.id}>
                    <TableCell className="px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-branding-dark text-white text-xs">
                        {(page - 1) * limit + index + 1}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium px-4 py-3">{studyProgram.code}</TableCell>
                    <TableCell className="text-muted-foreground px-4 py-3">{studyProgram.name}</TableCell>
                    <TableCell className="text-muted-foreground px-4 py-3">
                      {getFacultyName(studyProgram.facultyId)}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground px-4 py-3">
                      {new Date(studyProgram.createdAt).toLocaleDateString()}
                    </TableCell>
                    {showActions && (
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {canView && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-branding-dark hover:bg-branding-dark/90"
                              onClick={() => handleView(studyProgram)}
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
                              onClick={() => onEdit(studyProgram)}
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
                              onClick={() => onDelete(studyProgram)}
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

        <div ref={tableRef} className="md:hidden p-4">
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <Skeleton className="h-4 w-[120px] mb-2" />
                    <Skeleton className="h-4 w-[180px] mb-2" />
                    <Skeleton className="h-4 w-[100px]" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">{t(tableConfig.noResults)}</div>
          ) : (
            <div className="flex flex-col gap-4">
              {data.map((studyProgram) => (
                <Card key={studyProgram.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-medium">{studyProgram.code}</p>
                        <p className="text-sm text-muted-foreground">{studyProgram.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {t(tableConfig.faculty)}: {getFacultyName(studyProgram.facultyId)}
                        </p>
                      </div>
                      {showActions && (
                        <div className="flex gap-1">
                          {canView && (
                            <Button variant="ghost" size="icon" onClick={() => handleView(studyProgram)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          )}
                          {canEdit && (
                            <Button variant="ghost" size="icon" onClick={() => onEdit(studyProgram)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          )}
                          {canDelete && (
                            <Button variant="ghost" size="icon" onClick={() => onDelete(studyProgram)}>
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
          showingText={t(studyProgramManagementConfig.pagination.showingKey)}
          rowsText={t(studyProgramManagementConfig.pagination.rowsKey)}
          scrollRef={tableRef}
        />
      </CardContent>
    </Card>
  );
}
