"use client";

import { useState, useCallback } from "react";
import type { UserStudent } from "../types/userStudent";

export const useStudentDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<UserStudent | null>(null);

  const openDelete = useCallback((student: UserStudent) => {
    setSelectedStudent(student);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedStudent(null);
  }, []);

  return {
    isOpen,
    selectedStudent,
    openDelete,
    close,
  };
};
