export { UsersTable } from "./components/UsersTable";
export { UserManagementHeader } from "./components/UserManagementHeader";
export { UserFilters } from "./components/UserFilters";
export { UserForm } from "./components/UserForm";
export { UserDialog } from "./components/UserDialog";
export { UserView } from "./components/UserView";
export { DeleteUserDialog } from "./components/DeleteUserDialog";
export { ManagementTabs, resolveTab, TAB_QUERY_KEY } from "./components/ManagementTabs";
export type { ManagementTab, ManagementTabsProps } from "./components/ManagementTabs";

export { StudentManagementHeader } from "./components/StudentManagementHeader";
export { StudentFilters } from "./components/StudentFilters";
export { StudentsTable } from "./components/StudentsTable";
export { StudentForm } from "./components/StudentForm";
export { StudentDialog } from "./components/StudentDialog";
export { DeleteStudentDialog } from "./components/DeleteStudentDialog";

export { useUserManagement } from "./hooks/useUserManagement";
export { useUserFilters } from "./hooks/useUserFilters";
export { useUserDialog } from "./hooks/useUserDialog";
export { useDeleteDialog } from "./hooks/useDeleteDialog";

export { useStudentManagement } from "./hooks/useStudentManagement";
export { useStudentFilters } from "./hooks/useStudentFilters";
export { useStudentDialog } from "./hooks/useStudentDialog";

export {
  useFetchUserStudents,
  useFetchUserStudentById,
  useCreateUserStudent,
  useUpdateUserStudent,
  useDeleteUserStudent,
} from "./hooks/useUserStudent";

export { userStudentKeys } from "./hooks/userStudentKeys";

export type { User, UsersResponse, DeleteResponse, UserDialogMode, UserDialogState } from "./types";
export type { UserFormData } from "./schema/userFormSchema";
export type {
  UserStudent,
  UserStudentFormData,
  UserStudentFilters,
  ApiUserStudentResponse,
  ApiUserStudentsResponse,
  ApiDeleteResponse,
} from "./types/userStudent";
