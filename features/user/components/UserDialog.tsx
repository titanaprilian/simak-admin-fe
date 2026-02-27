"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { UserForm } from "./UserForm";
import { UserView } from "./UserView";
import { StudyProgramOption, User, UserDialogMode } from "../types";
import { UserFormData } from "../schema/userFormSchema";
import {
  useFetchLecturerProfileById,
  useFetchRole,
  useFetchUserById,
} from "../hooks/useUser";
import { userManagementConfig } from "../config/userManagement";

interface UserDialogProps {
  isOpen: boolean;
  mode: UserDialogMode;
  selectedUser: User | null;
  onClose: () => void;
  onSubmit: (data: UserFormData) => void;
  isLoading?: boolean;
  studyPrograms?: StudyProgramOption[];
  isLoadingStudyPrograms?: boolean;
}

export function UserDialog({
  isOpen,
  mode,
  selectedUser,
  onClose,
  onSubmit,
  isLoading,
  studyPrograms,
  isLoadingStudyPrograms,
}: UserDialogProps) {
  const t = useTranslations();
  const { data: rolesData, isLoading: rolesLoading } = useFetchRole();

  const { data: userData, isLoading: userLoading } = useFetchUserById(
    (mode === "view" || mode === "edit") && selectedUser ? selectedUser.id : null,
  );
  const targetRoleName =
    userData?.roleName || selectedUser?.roleName || "";
  const isTargetSuperAdmin =
    targetRoleName.replace(/\s+/g, "").toLowerCase() === "superadmin";
  const shouldFetchLecturer =
    (mode === "view" || mode === "edit") &&
    Boolean(selectedUser) &&
    !isTargetSuperAdmin;

  const { data: lecturerData, isLoading: lecturerLoading } =
    useFetchLecturerProfileById(
      shouldFetchLecturer && selectedUser ? selectedUser.id : null,
      shouldFetchLecturer,
    );

  const dialogConfig = userManagementConfig.dialog[mode];
  const Icon = dialogConfig.icon;

  const isViewLoading = mode === "view" && (userLoading || lecturerLoading);
  const isEditLoading = mode === "edit" && (userLoading || lecturerLoading);
  const isFormLoading = isLoading || isEditLoading;

  const defaultValues: UserFormData | undefined = userData
    ? {
        accountType: isTargetSuperAdmin ? "admin" : "dosen",
        loginId: userData.loginId || "",
        email: userData.email,
        roleId: userData.roleId as UserFormData["roleId"],
        status: userData.isActive ? "active" : "inactive",
        lecturerFullName: lecturerData?.fullName || "",
        lecturerGender: lecturerData?.gender || "MALE",
        lecturerStudyProgramId: lecturerData?.studyProgramId || "",
        lecturerNidn: lecturerData?.nidn || "",
      }
    : mode === "edit" && userLoading
    ? undefined
    : selectedUser
    ? {
        accountType:
          selectedUser.roleName?.replace(/\s+/g, "").toLowerCase() ===
          "superadmin"
            ? "admin"
            : "dosen",
        loginId: selectedUser.loginId || "",
        email: selectedUser.email,
        roleId: selectedUser.roleId as UserFormData["roleId"],
        status: selectedUser.isActive ? "active" : "inactive",
        lecturerFullName: lecturerData?.fullName || "",
        lecturerGender: lecturerData?.gender || "MALE",
        lecturerStudyProgramId: lecturerData?.studyProgramId || "",
        lecturerNidn: lecturerData?.nidn || "",
      }
    : undefined;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-lg">
                {t(dialogConfig.titleKey)}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(dialogConfig.descriptionKey)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {mode === "view" ? (
          <UserView
            user={userData || selectedUser}
            roles={rolesData?.data}
            lecturer={lecturerData}
            isLoading={isViewLoading}
          />
        ) : (
          <UserForm
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            isLoading={isFormLoading}
            roles={rolesData?.data}
            isLoadingRoles={rolesLoading}
            studyPrograms={studyPrograms}
            isLoadingStudyPrograms={isLoadingStudyPrograms}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
