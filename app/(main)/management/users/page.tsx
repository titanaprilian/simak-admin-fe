"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DeleteUserDialog,
  ManagementTabs,
  ManagementTab,
  resolveTab,
  TAB_QUERY_KEY,
  UserDialog,
  UserFilters,
  UserManagementHeader,
  UsersTable,
  useUserManagement,
  DeleteStudentDialog,
  StudentDialog,
  StudentFilters,
  StudentManagementHeader,
  StudentsTable,
  useStudentManagement,
} from "@/features/user";
import {
  DeleteLecturerDialog,
  LecturerDialog,
  LecturerFilters,
  LecturerManagementHeader,
  LecturersTable,
  useLecturerManagement,
} from "@/features/lecturers";
import { useUserPermissions } from "@/features/rbac";
import { Skeleton } from "@/components/ui/skeleton";

interface TabPanelProps {
  permissions: ReturnType<typeof useUserPermissions>;
  activeTab: ManagementTab;
  onTabChange: (tab: ManagementTab) => void;
}

function PlainUsersPanel({
  permissions,
  activeTab,
  onTabChange,
}: TabPanelProps & {
  activeTab: ManagementTab;
  onTabChange: (tab: ManagementTab) => void;
}) {
  const {
    filters,
    users,
    pagination,
    usersLoading,
    roles,
    rolesLoading,
    studyPrograms,
    studyProgramsLoading,
    deleteUser,
    handleDeleteUser,
    dialog,
    deleteDialog,
    handleSubmit,
    createUserLoading,
    updateUserLoading,
    deleteUserLoading,
  } = useUserManagement();

  return (
    <div className="space-y-6">
      <UserManagementHeader
        onAddUser={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <ManagementTabs activeTab={activeTab} onTabChange={onTabChange} />
      <UserFilters
        search={filters.search}
        role={filters.role}
        roles={roles}
        isLoadingRoles={rolesLoading}
        onSearchChange={filters.setSearch}
        onRoleChange={filters.setRole}
      />
      <UsersTable
        data={users || []}
        isLoading={usersLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deleteUser}
        permissions={permissions}
      />
      <UserDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedUser={dialog.selectedUser}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createUserLoading || updateUserLoading}
        studyPrograms={studyPrograms}
        isLoadingStudyPrograms={studyProgramsLoading}
      />
      <DeleteUserDialog
        user={deleteDialog.selectedUser}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteUserLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedUser) {
            handleDeleteUser(deleteDialog.selectedUser.id);
          }
        }}
      />
    </div>
  );
}

function LecturerUsersPanel({
  permissions,
  activeTab,
  onTabChange,
}: TabPanelProps) {
  const {
    filters,
    lecturers,
    pagination,
    lecturersLoading,
    studyProgramOptions,
    studyProgramOptionsLoading,
    dialog,
    deleteDialog,
    deleteLecturer,
    handleDeleteLecturer,
    handleSubmit,
    createLecturerLoading,
    updateLecturerLoading,
    deleteLecturerLoading,
    roles,
    rolesLoading,
    roleScope,
  } = useLecturerManagement();

  return (
    <div className="space-y-6">
      <LecturerManagementHeader
        onAddLecturer={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <ManagementTabs activeTab={activeTab} onTabChange={onTabChange} />
      <LecturerFilters
        search={filters.search}
        studyProgramId={filters.studyProgramId}
        studyProgramOptions={studyProgramOptions}
        isLoadingStudyPrograms={studyProgramOptionsLoading}
        onSearchChange={filters.setSearch}
        onStudyProgramChange={filters.setStudyProgramId}
      />
      <LecturersTable
        data={lecturers || []}
        studyProgramOptions={studyProgramOptions}
        isLoading={lecturersLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deleteLecturer}
        permissions={permissions}
      />
      <LecturerDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedLecturer={dialog.selectedLecturer}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createLecturerLoading || updateLecturerLoading}
        studyProgramOptions={studyProgramOptions}
        createStudyProgramOptions={roleScope.formStudyProgramOptions}
        isLoadingStudyPrograms={studyProgramOptionsLoading}
        isLoadingCreateStudyPrograms={roleScope.formStudyProgramOptionsLoading}
        facultyOptions={roleScope.facultyOptions}
        isLoadingFaculties={roleScope.facultyOptionsLoading}
        selectedFacultyId={roleScope.selectedFacultyId}
        onFacultyChange={roleScope.setSelectedFacultyId}
        isSuperAdmin={roleScope.isSuperAdmin}
        isStudyProgramAdmin={roleScope.isStudyProgramAdmin}
        scopedStudyProgramId={roleScope.scopedStudyProgramId}
        roles={roles}
        isLoadingRoles={rolesLoading}
      />
      <DeleteLecturerDialog
        lecturer={deleteDialog.selectedLecturer}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteLecturerLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedLecturer) {
            handleDeleteLecturer(deleteDialog.selectedLecturer.id);
          }
        }}
      />
    </div>
  );
}

function StudentPanel({
  permissions,
  activeTab,
  onTabChange,
}: TabPanelProps) {
  const {
    filters,
    students,
    pagination,
    studentsLoading,
    roles,
    rolesLoading,
    studyPrograms,
    studyProgramsLoading,
    dialog,
    deleteDialog,
    deleteStudent,
    handleDeleteStudent,
    handleSubmit,
    createStudentLoading,
    updateStudentLoading,
    deleteStudentLoading,
  } = useStudentManagement();

  return (
    <div className="space-y-6">
      <StudentManagementHeader
        onAddStudent={dialog.openAdd}
        canCreate={permissions.canCreate}
      />
      <ManagementTabs activeTab={activeTab} onTabChange={onTabChange} />
      <StudentFilters
        search={filters.search}
        isActive={filters.isActive}
        onSearchChange={filters.setSearch}
        onIsActiveChange={filters.setIsActive}
      />
      <StudentsTable
        data={students || []}
        isLoading={studentsLoading}
        page={pagination?.page || 1}
        limit={pagination?.limit || 10}
        total={pagination?.total || 0}
        onPageChange={filters.setPage}
        onLimitChange={filters.setLimit}
        onView={dialog.openView}
        onEdit={dialog.openEdit}
        onDelete={deleteStudent}
        permissions={permissions}
      />
      <StudentDialog
        isOpen={dialog.isOpen}
        mode={dialog.mode}
        selectedStudent={dialog.selectedStudent}
        onClose={dialog.close}
        onSubmit={handleSubmit}
        isLoading={createStudentLoading || updateStudentLoading}
        roles={roles}
        studyProgramOptions={studyPrograms}
        isLoadingStudyPrograms={studyProgramsLoading}
      />
      <DeleteStudentDialog
        student={deleteDialog.selectedStudent}
        isOpen={deleteDialog.isOpen}
        isLoading={deleteStudentLoading}
        onClose={deleteDialog.close}
        onConfirm={() => {
          if (deleteDialog.selectedStudent) {
            handleDeleteStudent(deleteDialog.selectedStudent.id);
          }
        }}
      />
    </div>
  );
}

function UsersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = resolveTab(searchParams.get(TAB_QUERY_KEY));
  const permissions = useUserPermissions();

  const handleTabChange = (tab: ManagementTab) => {
    if (tab === activeTab) return;

    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set(TAB_QUERY_KEY, tab);
    nextParams.delete("search");
    nextParams.delete("page");
    nextParams.delete("limit");
    nextParams.delete("role");
    nextParams.delete("studyProgramId");

    const query = nextParams.toString();
    router.push(query ? `?${query}` : "?", { scroll: false });
  };

  return (
    <div className="space-y-6">
      {activeTab === "plain" ? (
        <PlainUsersPanel
          permissions={permissions}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      ) : activeTab === "student" ? (
        <StudentPanel
          permissions={permissions}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      ) : (
        <LecturerUsersPanel
          permissions={permissions}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      )}
    </div>
  );
}

function UsersLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-[240px]" />
      <div className="flex items-center justify-between">
        <Skeleton className="h-14 w-[300px]" />
        <Skeleton className="h-10 w-[120px]" />
      </div>
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-[400px] w-full" />
    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={<UsersLoading />}>
      <UsersContent />
    </Suspense>
  );
}
