"use client";

import { Suspense } from "react";
import {
  PositionFiltersComponent,
  PositionManagementHeader,
  PositionTable,
  PositionDialog,
  DeletePositionDialog,
  usePositionManagement,
} from "@/features/position";
import { useFeaturePermissions } from "@/features/rbac";
import { Skeleton } from "@/components/ui/skeleton";

function PositionsContent() {
  const {
    filters,
    positions,
    pagination,
    positionsLoading,
    dialog,
    deleteDialog,
    handleSubmit,
    deletePosition,
    handleDeletePosition,
    createPositionLoading,
    updatePositionLoading,
    deletePositionLoading,
  } = usePositionManagement();

  const permissions = useFeaturePermissions("position_management");

  return (
    <div className="space-y-6">
      <PositionManagementHeader
        onAddPosition={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <PositionFiltersComponent
        search={filters.search}
        scopeType={filters.scopeType}
        onSearchChange={filters.setSearch}
        onScopeTypeChange={filters.setScopeType}
      />
      <PositionTable
        data={positions || []}
        isLoading={positionsLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deletePosition}
        permissions={permissions}
      />
      <PositionDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedPosition={dialog.selectedPosition}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createPositionLoading || updatePositionLoading}
      />
      <DeletePositionDialog
        position={deleteDialog.selectedPosition}
        isOpen={deleteDialog.isOpen}
        isLoading={deletePositionLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedPosition) {
            handleDeletePosition(deleteDialog.selectedPosition.id);
          }
        }}
      />
    </div>
  );
}

function PositionsLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-14 w-[300px]" />
        <Skeleton className="h-10 w-[120px]" />
      </div>
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-[400px] w-full" />
    </div>
  );
}

export default function PositionsPage() {
  return (
    <Suspense fallback={<PositionsLoading />}>
      <PositionsContent />
    </Suspense>
  );
}
