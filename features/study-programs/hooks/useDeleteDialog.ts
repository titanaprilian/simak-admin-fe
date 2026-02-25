"use client";

import { useState, useCallback } from "react";
import { StudyProgram } from "../types";

export const useDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStudyProgram, setSelectedStudyProgram] =
    useState<StudyProgram | null>(null);

  const openDelete = useCallback((studyProgram: StudyProgram) => {
    setSelectedStudyProgram(studyProgram);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedStudyProgram(null);
  }, []);

  return {
    isOpen,
    selectedStudyProgram,
    openDelete,
    close,
  };
};
