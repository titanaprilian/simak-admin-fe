"use client";

import { useTranslations } from "@/lib/i18n/useTranslation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { StudentForm } from "./StudentForm";
import { userManagementConfig } from "../config/userManagement";
import type { UserStudent } from "../types/userStudent";
import type { StudentFormData } from "../schema/studentFormSchema";
import { useFetchUserStudentById } from "../hooks/useUserStudent";
import { Role, StudyProgramOption } from "../types";

type StudentDialogMode = "add" | "edit" | "view";

interface StudentDialogProps {
  isOpen: boolean;
  mode: StudentDialogMode;
  selectedStudent: UserStudent | null;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => void;
  isLoading?: boolean;
  roles?: Role[];
  studyProgramOptions?: StudyProgramOption[];
  isLoadingStudyPrograms?: boolean;
}

export function StudentDialog({
  isOpen,
  mode,
  selectedStudent,
  onClose,
  onSubmit,
  isLoading,
  roles = [],
  studyProgramOptions = [],
  isLoadingStudyPrograms,
}: StudentDialogProps) {
  const t = useTranslations();

  const { data: studentData, isLoading: studentLoading } = useFetchUserStudentById(
    (mode === "view" || mode === "edit") && selectedStudent ? selectedStudent.id : null
  );

  const dialogTitles: Record<StudentDialogMode, string> = {
    add: "user.student.add.title",
    edit: "user.student.edit.title",
    view: "user.student.view.title",
  };

  const dialogDescriptions: Record<StudentDialogMode, string> = {
    add: "user.student.add.description",
    edit: "user.student.edit.description",
    view: "user.student.view.description",
  };

  const isViewLoading = mode === "view" && studentLoading;
  const isEditLoading = mode === "edit" && studentLoading;
  const isFormLoading = isLoading || isEditLoading;

  const defaultValues: StudentFormData | undefined = studentData
    ? {
        loginId: studentData.nim,
        name: studentData.name,
        email: studentData.email,
        phoneNumber: studentData.phoneNumber,
        address: studentData.address,
        birthYear: studentData.birthYear,
        cityBirth: studentData.cityBirth,
        gender: studentData.gender,
        generation: studentData.generation,
        yearOfEntry: studentData.yearOfEntry,
        jenis: studentData.jenis,
        kelas: studentData.kelas,
        semester: studentData.semester,
        roleId: studentData.roleId,
        studyProgramId: studentData.studyProgramId,
        isActive: studentData.isActive,
      }
    : mode === "edit" && studentLoading
    ? undefined
    : selectedStudent
    ? {
        loginId: selectedStudent.nim,
        name: selectedStudent.name,
        email: selectedStudent.email,
        phoneNumber: selectedStudent.phoneNumber,
        address: selectedStudent.address,
        birthYear: selectedStudent.birthYear,
        cityBirth: selectedStudent.cityBirth,
        gender: selectedStudent.gender,
        generation: selectedStudent.generation,
        yearOfEntry: selectedStudent.yearOfEntry,
        jenis: selectedStudent.jenis,
        kelas: selectedStudent.kelas,
        semester: selectedStudent.semester,
        roleId: selectedStudent.roleId,
        studyProgramId: selectedStudent.studyProgramId,
        isActive: selectedStudent.isActive,
      }
    : undefined;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-branding-dark">
              <userManagementConfig.studentConfig.avatarIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-lg">
                {t(dialogTitles[mode])}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {t(dialogDescriptions[mode])}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {mode === "view" ? (
          <div className="space-y-4 rounded-lg border p-4">
            {isViewLoading ? (
              <div className="space-y-2">
                <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
              </div>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.nim")}</p>
                  <p className="font-medium">{studentData?.nim || selectedStudent?.nim}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.name")}</p>
                  <p className="font-medium">{studentData?.name || selectedStudent?.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.email")}</p>
                  <p className="font-medium">{studentData?.email || selectedStudent?.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.phoneNumber")}</p>
                  <p className="font-medium">{studentData?.phoneNumber || selectedStudent?.phoneNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.address")}</p>
                  <p className="font-medium">{studentData?.address || selectedStudent?.address}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.birthYear")}</p>
                    <p className="font-medium">{studentData?.birthYear || selectedStudent?.birthYear}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.cityBirth")}</p>
                    <p className="font-medium">{studentData?.cityBirth || selectedStudent?.cityBirth}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.gender")}</p>
                    <p className="font-medium">
                      {studentData?.gender === "male"
                        ? t("user.student.form.gender.male")
                        : t("user.student.form.gender.female")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.generation")}</p>
                    <p className="font-medium">{studentData?.generation || selectedStudent?.generation}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.yearOfEntry")}</p>
                    <p className="font-medium">{studentData?.yearOfEntry || selectedStudent?.yearOfEntry}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.studyProgramId")}</p>
                    <p className="font-medium">
                      {studyProgramOptions.find((sp) => sp.id === (studentData?.studyProgramId || selectedStudent?.studyProgramId))?.name || "-"}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.jenis")}</p>
                    <p className="font-medium">
                      {studentData?.jenis === "reguler"
                        ? t("user.student.form.jenis.reguler")
                        : t("user.student.form.jenis.reguler_transfer")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.kelas")}</p>
                    <p className="font-medium">{studentData?.kelas || selectedStudent?.kelas}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.semester")}</p>
                    <p className="font-medium">{studentData?.semester || selectedStudent?.semester}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("user.student.fields.isActive")}</p>
                  <p className="font-medium">
                    {studentData?.isActive || selectedStudent?.isActive
                      ? t("user.student.form.isActive.active")
                      : t("user.student.form.isActive.inactive")}
                  </p>
                </div>
              </>
            )}
          </div>
        ) : (
          <StudentForm
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            isLoading={isFormLoading}
            roles={roles}
            studyProgramOptions={studyProgramOptions}
            isLoadingStudyPrograms={isLoadingStudyPrograms}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
