"use client";

import { useState, useCallback, useMemo } from "react";
import { Lecturer, LecturerDialogMode } from "../types";

export const useLecturerDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<LecturerDialogMode>("add");
  const [selectedLecturer, setSelectedLecturer] = useState<Lecturer | null>(
    null,
  );

  const openAdd = useCallback(() => {
    setMode("add");
    setSelectedLecturer(null);
    setIsOpen(true);
  }, []);

  const openEdit = useCallback((lecturer: Lecturer) => {
    setMode("edit");
    setSelectedLecturer(lecturer);
    setIsOpen(true);
  }, []);

  const openView = useCallback((lecturer: Lecturer) => {
    setMode("view");
    setSelectedLecturer(lecturer);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setSelectedLecturer(null), 200);
  }, []);

  const title = useMemo(() => {
    switch (mode) {
      case "add":
        return "Add Lecturer";
      case "edit":
        return "Edit Lecturer";
      case "view":
        return "Lecturer Details";
      default:
        return "";
    }
  }, [mode]);

  return {
    isOpen,
    mode,
    selectedLecturer,
    title,
    openAdd,
    openEdit,
    openView,
    close,
  };
};
