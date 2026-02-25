"use client";

import { useState, useCallback, useMemo } from "react";
import { StudyProgram, StudyProgramDialogMode } from "../types";

export const useStudyProgramDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<StudyProgramDialogMode>("add");
  const [selectedStudyProgram, setSelectedStudyProgram] =
    useState<StudyProgram | null>(null);

  const openAdd = useCallback(() => {
    setMode("add");
    setSelectedStudyProgram(null);
    setIsOpen(true);
  }, []);

  const openEdit = useCallback((studyProgram: StudyProgram) => {
    setMode("edit");
    setSelectedStudyProgram(studyProgram);
    setIsOpen(true);
  }, []);

  const openView = useCallback((studyProgram: StudyProgram) => {
    setMode("view");
    setSelectedStudyProgram(studyProgram);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setSelectedStudyProgram(null), 200);
  }, []);

  const title = useMemo(() => {
    switch (mode) {
      case "add":
        return "Add Study Program";
      case "edit":
        return "Edit Study Program";
      case "view":
        return "Study Program Details";
      default:
        return "";
    }
  }, [mode]);

  return {
    isOpen,
    mode,
    selectedStudyProgram,
    title,
    openAdd,
    openEdit,
    openView,
    close,
  };
};
