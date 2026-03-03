"use client";

import { useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { TablePagination } from "@/components/ui/table-pagination";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { academicTermManagementConfig } from "../config/academicTermManagement";
import type { AcademicTerm } from "../types/academicTerm";
import { format } from "date-fns";
import { enUS, es, id } from "date-fns/locale";
import { useI18n } from "@/app/providers/I18nProvider";

interface AcademicTermTableProps {
  data: AcademicTerm[];
  isLoading: boolean;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onView: (academicTerm: AcademicTerm) => void;
  onEdit: (academicTerm: AcademicTerm) => void;
  onDelete: (academicTerm: AcademicTerm) => void;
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
          <Skeleton className="h-4 w-[120px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[80px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[60px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[100px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-4 w-[100px]" />
        </TableCell>
        <TableCell className="px-4 py-3">
          <Skeleton className="h-6 w-[60px] rounded-full" />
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

export function AcademicTermTable({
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
}: AcademicTermTableProps) {
  const t = useTranslations();
  const [viewingId, setViewingId] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const canView = permissions?.canRead ?? true;
  const canEdit = permissions?.canUpdate ?? true;
  const canDelete = permissions?.canDelete ?? true;
  const showActions = canView || canEdit || canDelete;
  const noResultsColSpan = showActions ? 8 : 7;

  const handleView = async (academicTerm: AcademicTerm) => {
    setViewingId(academicTerm.id);
    setTimeout(async () => {
      await onView(academicTerm);
      setViewingId(null);
    }, 0);
  };

  const tableConfig = academicTermManagementConfig.table;

  const { locale } = useI18n();

  const localeMap: Record<string, typeof enUS> = {
    en: enUS,
    es: es,
    id: id,
  };

  const dateFnsLocale = localeMap[locale] || enUS;

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "d MMMM yyyy", {
      locale: dateFnsLocale,
    });
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div ref={tableRef} className="relative w-full overflow-auto">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] px-4 py-3">
                  {t(tableConfig.noKey)}
                </TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">
                  {t(tableConfig.academicYearKey)}
                </TableHead>
                <TableHead className="min-w-[80px] px-4 py-3">
                  {t(tableConfig.termTypeKey)}
                </TableHead>
                <TableHead className="min-w-[80px] px-4 py-3">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="cursor-help border-b border-dotted border-muted-foreground">
                        {t(tableConfig.termOrderKey)}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[250px]">
                      <p>{t(tableConfig.termOrderTooltipKey)}</p>
                    </TooltipContent>
                  </Tooltip>
                </TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">
                  {t(tableConfig.startDateKey)}
                </TableHead>
                <TableHead className="min-w-[120px] px-4 py-3">
                  {t(tableConfig.endDateKey)}
                </TableHead>
                <TableHead className="min-w-[80px] px-4 py-3">
                  {t(tableConfig.isActiveKey)}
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
                data.map((academicTerm, index) => (
                  <TableRow key={academicTerm.id}>
                    <TableCell className="px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-branding-dark text-xs text-white">
                        {(page - 1) * limit + index + 1}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 font-medium">
                      {academicTerm.academicYear}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      {academicTerm.termType === "GANJIL"
                        ? t(academicTermManagementConfig.termTypes.GANJIL)
                        : t(academicTermManagementConfig.termTypes.GENAP)}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      {academicTerm.termOrder}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {formatDate(academicTerm.startDate)}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">
                      {formatDate(academicTerm.endDate)}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <Badge
                        variant={
                          academicTerm.isActive ? "default" : "secondary"
                        }
                        className={
                          academicTerm.isActive
                            ? "bg-green-500 hover:bg-green-500"
                            : ""
                        }
                      >
                        {academicTerm.isActive
                          ? t(tableConfig.isActiveValueKey)
                          : t(tableConfig.isInactiveValueKey)}
                      </Badge>
                    </TableCell>
                    {showActions && (
                      <TableCell className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {canView && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 bg-branding-dark hover:bg-branding-dark/90"
                              onClick={() => handleView(academicTerm)}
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
                              onClick={() => onEdit(academicTerm)}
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
                              onClick={() => onDelete(academicTerm)}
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

        <TablePagination
          page={page}
          limit={limit}
          total={total}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
          showingText={t(academicTermManagementConfig.pagination.showingKey)}
          rowsText={t(academicTermManagementConfig.pagination.rowsKey)}
          scrollRef={tableRef}
        />
      </CardContent>
    </Card>
  );
}
