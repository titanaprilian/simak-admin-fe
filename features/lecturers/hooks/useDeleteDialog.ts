"use client";

import { useState, useCallback } from "react";
import { Lecturer } from "../types";

export const useDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLecturer, setSelectedLecturer] =
    useState<Lecturer | null>(null);

  const openDelete = useCallback((lecturer: Lecturer) => {
    setSelectedLecturer(lecturer);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedLecturer(null);
  }, []);

  return {
    isOpen,
    selectedLecturer,
    openDelete,
    close,
  };
};
