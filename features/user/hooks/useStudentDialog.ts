"use client";

import { useState } from "react";
import type { UserStudent } from "../types/userStudent";

type StudentDialogMode = "add" | "edit" | "view";

interface StudentDialogState {
  isOpen: boolean;
  mode: StudentDialogMode;
  selectedStudent: UserStudent | null;
}

export function useStudentDialog() {
  const [state, setState] = useState<StudentDialogState>({
    isOpen: false,
    mode: "add",
    selectedStudent: null,
  });

  const openAdd = () => {
    setState({
      isOpen: true,
      mode: "add",
      selectedStudent: null,
    });
  };

  const openEdit = (student: UserStudent) => {
    setState({
      isOpen: true,
      mode: "edit",
      selectedStudent: student,
    });
  };

  const openView = (student: UserStudent) => {
    setState({
      isOpen: true,
      mode: "view",
      selectedStudent: student,
    });
  };

  const close = () => {
    setState({
      isOpen: false,
      mode: "add",
      selectedStudent: null,
    });
  };

  return {
    isOpen: state.isOpen,
    mode: state.mode,
    selectedStudent: state.selectedStudent,
    openAdd,
    openEdit,
    openView,
    close,
  };
}
