export const userStudentKeys = {
  all: ["user-students"] as const,
  lists: () => [...userStudentKeys.all, "list"] as const,
  list: (filters: unknown) =>
    [...userStudentKeys.lists(), filters] as const,
  details: () => [...userStudentKeys.all, "detail"] as const,
  detail: (id: string) =>
    [...userStudentKeys.details(), id] as const,
};
